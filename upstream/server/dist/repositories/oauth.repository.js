var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var OAuthRepository_1;
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { createRemoteJWKSet, jwtVerify } from 'jose';
import { ClientSecretBasic, ClientSecretPost, None, allowInsecureRequests as allowInsecureRequestsExecute, authorizationCodeGrant, buildAuthorizationUrl, calculatePKCECodeChallenge, discovery, fetchUserInfo, randomPKCECodeVerifier, randomState, skipSubjectCheck, } from 'openid-client';
import { OAuthTokenEndpointAuthMethod } from "../enum.js";
import { LoggingRepository } from "./logging.repository.js";
let OAuthRepository = OAuthRepository_1 = class OAuthRepository {
    logger;
    constructor(logger) {
        this.logger = logger;
        this.logger.setContext(OAuthRepository_1.name);
    }
    async authorize(config, redirectUrl, state, codeChallenge) {
        const client = await this.getClient(config);
        state ??= randomState();
        let codeVerifier;
        if (codeChallenge) {
            codeVerifier = null;
        }
        else {
            codeVerifier = randomPKCECodeVerifier();
            codeChallenge = await calculatePKCECodeChallenge(codeVerifier);
        }
        const params = {
            redirect_uri: redirectUrl,
            scope: config.scope,
            state,
        };
        if (config.prompt) {
            params.prompt = config.prompt;
        }
        if (client.serverMetadata().supportsPKCE()) {
            params.code_challenge = codeChallenge;
            params.code_challenge_method = 'S256';
        }
        const url = buildAuthorizationUrl(client, params).href;
        return { url, state, codeVerifier };
    }
    async getLogoutEndpoint(config) {
        const client = await this.getClient(config);
        return client.serverMetadata().end_session_endpoint;
    }
    async getProfileAndOAuthSid(config, url, expectedState, codeVerifier) {
        const client = await this.getClient(config);
        const pkceCodeVerifier = client.serverMetadata().supportsPKCE() ? codeVerifier : undefined;
        try {
            const tokens = await authorizationCodeGrant(client, new URL(url), { expectedState, pkceCodeVerifier });
            let rawProfile;
            const tokenClaims = tokens.claims();
            if (tokenClaims && 'email' in tokenClaims) {
                this.logger.debug('Using ID token claims instead of userinfo endpoint');
                rawProfile = tokenClaims;
            }
            else {
                rawProfile = await fetchUserInfo(client, tokens.access_token, skipSubjectCheck);
            }
            if (!rawProfile.sub) {
                throw new Error('Unexpected profile response, no `sub`');
            }
            let sid;
            if (tokens.id_token) {
                const claims = tokens.claims();
                if (typeof claims?.sid === 'string') {
                    sid = claims.sid;
                }
            }
            return { rawProfile, sid, idToken: tokens.id_token };
        }
        catch (error) {
            if (error.message.includes('unexpected JWT alg received')) {
                this.logger.warn([
                    'Algorithm mismatch. Make sure the signing algorithm is set correctly in the OAuth settings.',
                    'Or, that you have specified a signing key in your OAuth provider.',
                ].join(' '));
            }
            this.logger.error('OAuth login failed', error);
            throw new Error('OAuth login failed', { cause: error });
        }
    }
    async getProfilePicture(url) {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Failed to fetch picture: ${response.statusText}`);
        }
        return response.arrayBuffer();
    }
    jwksClients = new Map();
    async validateLogoutToken(config, logoutToken) {
        const client = await this.getClient(config);
        const algorithm = client.clientMetadata().id_token_signed_response_alg ?? 'RS256';
        let keyOrGetter;
        try {
            if (algorithm.startsWith('HS')) {
                keyOrGetter = new TextEncoder().encode(config.clientSecret);
            }
            else {
                const jwksUri = client.serverMetadata().jwks_uri;
                if (!jwksUri) {
                    throw new Error('Unable to get JWKS URI');
                }
                if (!this.jwksClients.has(jwksUri)) {
                    this.jwksClients.set(jwksUri, createRemoteJWKSet(new URL(jwksUri)));
                }
                keyOrGetter = this.jwksClients.get(jwksUri);
            }
            const { payload } = await jwtVerify(logoutToken, keyOrGetter, {
                issuer: client.serverMetadata().issuer,
                audience: config.clientId,
                algorithms: [algorithm],
                maxTokenAge: '2m',
                clockTolerance: '5s',
            });
            const events = payload.events;
            if (!events || !events['http://schemas.openid.net/event/backchannel-logout']) {
                throw new Error('Missing backchannel-logout event claim');
            }
            if (payload.nonce) {
                throw new Error('Logout token must not contain a nonce');
            }
            return {
                sub: payload.sub,
                sid: payload.sid,
            };
        }
        catch (error) {
            this.logger.error(`Error validating JWT logout token: ${error.message}`);
            this.logger.error(error);
            throw new Error('Error validating JWT logout token', { cause: error });
        }
    }
    async getClient({ issuerUrl, clientId, clientSecret, profileSigningAlgorithm, signingAlgorithm, tokenEndpointAuthMethod, timeout, allowInsecureRequests, }) {
        try {
            return await discovery(new URL(issuerUrl), clientId, {
                client_secret: clientSecret,
                response_types: ['code'],
                userinfo_signed_response_alg: profileSigningAlgorithm === 'none' ? undefined : profileSigningAlgorithm,
                id_token_signed_response_alg: signingAlgorithm,
            }, this.getTokenAuthMethod(tokenEndpointAuthMethod, clientSecret), {
                execute: allowInsecureRequests ? [allowInsecureRequestsExecute] : [],
                timeout,
            });
        }
        catch (error) {
            this.logger.error('Error in OAuth discovery', error);
            throw new InternalServerErrorException(`Error in OAuth discovery: ${error}`, { cause: error });
        }
    }
    getTokenAuthMethod(tokenEndpointAuthMethod, clientSecret) {
        if (!clientSecret) {
            return None();
        }
        switch (tokenEndpointAuthMethod) {
            case OAuthTokenEndpointAuthMethod.ClientSecretPost: {
                return ClientSecretPost(clientSecret);
            }
            case OAuthTokenEndpointAuthMethod.ClientSecretBasic: {
                return ClientSecretBasic(clientSecret);
            }
            default: {
                return None();
            }
        }
    }
};
OAuthRepository = OAuthRepository_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [LoggingRepository])
], OAuthRepository);
export { OAuthRepository };
//# sourceMappingURL=oauth.repository.js.map