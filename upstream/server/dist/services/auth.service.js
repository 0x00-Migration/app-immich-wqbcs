var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { BadRequestException, ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common';
import { parseCookie } from 'cookie';
import { DateTime } from 'luxon';
import { LOGIN_DUMMY_HASH, LOGIN_URL, MOBILE_REDIRECT, SALT_ROUNDS } from "../constants.js";
import { OAuthProfileSchema, } from "../dtos/auth.dto.js";
import { defaults } from "../dtos/config.dto.js";
import { mapUserAdmin } from "../dtos/user.dto.js";
import { AuthType, ImmichCookie, ImmichHeader, ImmichQuery, JobName, Permission } from "../enum.js";
import { BaseService } from "./base.service.js";
import { isGranted } from "../utils/access.js";
import { generateProfileImage } from "../utils/profile-image.js";
import { getUserAgentDetails } from "../utils/request.js";
let AuthService = class AuthService extends BaseService {
    async login(dto, details) {
        const config = await this.getConfig({ withCache: false });
        if (!config.passwordLogin.enabled) {
            throw new UnauthorizedException('Password login has been disabled');
        }
        const user = await this.userRepository.getByEmail(dto.email, { withPassword: true });
        const isAuthenticated = this.cryptoRepository.compareBcrypt(dto.password, user?.password ?? LOGIN_DUMMY_HASH);
        if (!user || !user.password || !isAuthenticated) {
            this.logger.warn(`Failed login attempt for user ${dto.email} from ip address ${details.clientIp}`);
            throw new UnauthorizedException('Incorrect email or password');
        }
        return this.createLoginResponse(user, details);
    }
    async logout(auth, authType) {
        let oauthBearerToken;
        if (auth.session) {
            const session = await this.sessionRepository.get(auth.session.id);
            oauthBearerToken = session?.oauthBearerToken ?? undefined;
            await this.sessionRepository.delete(auth.session.id);
            await this.eventRepository.emit('SessionDelete', { sessionId: auth.session.id });
        }
        return {
            successful: true,
            redirectUri: await this.getLogoutEndpoint(authType, oauthBearerToken),
        };
    }
    async backchannelLogout(dto) {
        const { oauth } = await this.getConfig({ withCache: false });
        if (!oauth.enabled) {
            throw new BadRequestException('Received backchannel logout request but OAuth is not enabled');
        }
        let claims;
        try {
            claims = await this.oauthRepository.validateLogoutToken(oauth, dto.logout_token);
        }
        catch (error) {
            this.logger.error(`Error backchannel logout: ${error.message}`);
            this.logger.error(error);
            throw new BadRequestException('Error backchannel logout: token validation failed');
        }
        if (!claims) {
            throw new BadRequestException('Invalid logout token: no claims found');
        }
        if (!claims.sub && !claims.sid) {
            throw new BadRequestException('Invalid logout token: it must contain either a sub or a sid claim');
        }
        const deletedSessionIds = await this.sessionRepository.invalidateOAuth({
            oauthSid: claims.sid,
            oauthId: claims.sub,
        });
        for (const sessionId of deletedSessionIds) {
            await this.eventRepository.emit('SessionDelete', { sessionId });
        }
    }
    async changePassword(auth, dto) {
        const { password, newPassword } = dto;
        const user = await this.userRepository.getForChangePassword(auth.user.id);
        const isValid = this.validateSecret(password, user.password);
        if (!isValid) {
            throw new BadRequestException('Wrong password');
        }
        const hashedPassword = await this.cryptoRepository.hashBcrypt(newPassword, SALT_ROUNDS);
        const updatedUser = await this.userRepository.update(user.id, {
            password: hashedPassword,
            shouldChangePassword: false,
        });
        await this.eventRepository.emit('AuthChangePassword', {
            userId: user.id,
            currentSessionId: auth.session?.id,
            invalidateSessions: dto.invalidateSessions,
        });
        return mapUserAdmin(updatedUser);
    }
    async setupPinCode(auth, { pinCode }) {
        const user = await this.userRepository.getForPinCode(auth.user.id);
        if (!user) {
            throw new UnauthorizedException();
        }
        if (user.pinCode) {
            throw new BadRequestException('User already has a PIN code');
        }
        const hashed = await this.cryptoRepository.hashBcrypt(pinCode, SALT_ROUNDS);
        await this.userRepository.update(auth.user.id, { pinCode: hashed });
    }
    async resetPinCode(auth, dto) {
        const user = await this.userRepository.getForPinCode(auth.user.id);
        this.validatePinCode(user, dto);
        await this.userRepository.update(auth.user.id, { pinCode: null });
        await this.sessionRepository.lockAll(auth.user.id);
    }
    async changePinCode(auth, dto) {
        const user = await this.userRepository.getForPinCode(auth.user.id);
        this.validatePinCode(user, dto);
        const hashed = await this.cryptoRepository.hashBcrypt(dto.newPinCode, SALT_ROUNDS);
        await this.userRepository.update(auth.user.id, { pinCode: hashed });
    }
    validatePinCode(user, dto) {
        if (!user.pinCode) {
            throw new BadRequestException('User does not have a PIN code');
        }
        if (dto.password) {
            if (!this.validateSecret(dto.password, user.password)) {
                throw new BadRequestException('Wrong password');
            }
        }
        else if (dto.pinCode) {
            if (!this.validateSecret(dto.pinCode, user.pinCode)) {
                throw new BadRequestException('Wrong PIN code');
            }
        }
        else {
            throw new BadRequestException('Either password or pinCode is required');
        }
    }
    async adminSignUp(dto) {
        const admin = await this.createUser({
            isAdmin: true,
            email: dto.email,
            name: dto.name,
            password: dto.password,
            storageLabel: 'admin',
        });
        return mapUserAdmin(admin);
    }
    async authenticate({ headers, queryParams, metadata }) {
        const authDto = await this.validate({ headers, queryParams });
        const { adminRoute, sharedLinkRoute, uri } = metadata;
        const requestedPermission = metadata.permission ?? Permission.All;
        if (!authDto.user.isAdmin && adminRoute) {
            this.logger.warn(`Denied access to admin only route: ${uri}`);
            throw new ForbiddenException('Forbidden');
        }
        if (authDto.sharedLink && !sharedLinkRoute) {
            this.logger.warn(`Denied access to non-shared route: ${uri}`);
            throw new ForbiddenException('Forbidden');
        }
        if (authDto.apiKey &&
            requestedPermission !== false &&
            !isGranted({ requested: [requestedPermission], current: authDto.apiKey.permissions })) {
            throw new ForbiddenException(`Missing required permission: ${requestedPermission}`);
        }
        return authDto;
    }
    async validate({ headers, queryParams }) {
        const shareKey = (headers[ImmichHeader.SharedLinkKey] || queryParams[ImmichQuery.SharedLinkKey]);
        const shareSlug = (headers[ImmichHeader.SharedLinkSlug] || queryParams[ImmichQuery.SharedLinkSlug]);
        const session = (headers[ImmichHeader.UserToken] ||
            headers[ImmichHeader.SessionToken] ||
            queryParams[ImmichQuery.SessionKey] ||
            this.getBearerToken(headers) ||
            this.getCookieToken(headers));
        const apiKey = (headers[ImmichHeader.ApiKey] || queryParams[ImmichQuery.ApiKey]);
        if (shareKey) {
            return this.validateSharedLinkKey(shareKey);
        }
        if (shareSlug) {
            return this.validateSharedLinkSlug(shareSlug);
        }
        if (session) {
            return this.validateSession(session, headers);
        }
        if (apiKey) {
            return this.validateApiKey(apiKey);
        }
        throw new UnauthorizedException('Authentication required');
    }
    getMobileRedirect(url) {
        return `${MOBILE_REDIRECT}?${url.split('?', 2)[1] || ''}`;
    }
    async authorize(dto) {
        const { oauth } = await this.getConfig({ withCache: false });
        if (!oauth.enabled) {
            throw new BadRequestException('OAuth is not enabled');
        }
        return await this.oauthRepository.authorize(oauth, this.resolveRedirectUri(oauth, dto.redirectUri), dto.state, dto.codeChallenge);
    }
    parseOAuthClaims(profile, oauth) {
        const { defaultStorageQuota, storageLabelClaim, storageQuotaClaim, roleClaim } = oauth;
        return OAuthProfileSchema.parse({
            ...profile,
            defaults: { immich_quota_bytes: defaultStorageQuota },
            immich_storage_label: profile[storageLabelClaim],
            immich_quota_bytes: profile[storageQuotaClaim],
            immich_role: profile[roleClaim],
        });
    }
    async callback(dto, headers, loginDetails) {
        const { oauth } = await this.getConfig({ withCache: false });
        if (!oauth.enabled) {
            throw new BadRequestException('OAuth is not enabled');
        }
        const expectedState = dto.state ?? this.getCookieOauthState(headers);
        if (!expectedState?.length) {
            throw new BadRequestException('OAuth state is missing');
        }
        const codeVerifier = dto.codeVerifier ?? this.getCookieCodeVerifier(headers);
        if (!codeVerifier?.length) {
            throw new BadRequestException('OAuth code verifier is missing');
        }
        const url = this.resolveRedirectUri(oauth, dto.url);
        const { rawProfile, sid: oauthSid, idToken: oauthBearerToken, } = await this.oauthRepository.getProfileAndOAuthSid(oauth, url, expectedState, codeVerifier);
        const profile = this.parseOAuthClaims(rawProfile, oauth);
        const { autoRegister } = oauth;
        this.logger.debug(`Logging in with OAuth: ${JSON.stringify(profile)}`);
        let user = await this.userRepository.getByOAuthId(profile.sub);
        if (!user && profile.email) {
            const emailUser = await this.userRepository.getByEmail(profile.email);
            if (emailUser) {
                if (emailUser.oauthId) {
                    this.logger.debug('OAuth login conflict: email already linked to different account');
                    throw new BadRequestException('OAuth authentication failed');
                }
                user = await this.userRepository.update(emailUser.id, { oauthId: profile.sub });
            }
        }
        const isAdmin = profile.immich_role === 'admin';
        if (user && profile.immich_role && isAdmin !== user.isAdmin) {
            user = await this.userRepository.update(user.id, { isAdmin });
        }
        if (user) {
            user = await this.syncOAuthClaims(user, profile, oauth);
        }
        else {
            if (!autoRegister) {
                this.logger.warn(`Unable to register ${profile.sub}/${profile.email || '(no email)'}. User does not exist and auto registering is disabled. To enable set OAuth Auto Register to true in admin settings.`);
                throw new BadRequestException('OAuth authentication failed');
            }
            if (!profile.email) {
                throw new BadRequestException('OAuth profile does not have an email address');
            }
            this.logger.log(`Registering new user: ${profile.sub}/${profile.email}`);
            user = await this.createUser({
                name: profile.name ||
                    `${profile.given_name || ''} ${profile.family_name || ''}`.trim() ||
                    profile.preferred_username ||
                    profile.email,
                email: profile.email,
                oauthId: profile.sub,
                quotaSizeInBytes: profile.immich_quota_bytes === undefined ? profile.defaults.immich_quota_bytes : profile.immich_quota_bytes,
                storageLabel: profile.immich_storage_label ?? null,
                isAdmin,
            });
        }
        if (!user.profileImagePath && profile.picture) {
            await this.syncProfilePicture(user, profile.picture);
        }
        return this.createLoginResponse(user, loginDetails, oauthSid, oauthBearerToken);
    }
    async syncProfilePicture(user, url) {
        try {
            const oldPath = user.profileImagePath;
            const data = await this.oauthRepository.getProfilePicture(url);
            const config = await this.getConfig({ withCache: true });
            const profileImagePath = await generateProfileImage({ media: this.mediaRepository, crypto: this.cryptoRepository, storageCore: this.storageCore }, config, user.id, Buffer.from(data));
            await this.userRepository.update(user.id, { profileImagePath, profileChangedAt: new Date() });
            if (oldPath) {
                await this.jobRepository.queue({ name: JobName.FileDelete, data: { files: [oldPath] } });
            }
        }
        catch (error) {
            this.logger.warn(`Unable to sync oauth profile picture: ${error}\n${error?.stack}`);
        }
    }
    async link(auth, dto, headers) {
        const expectedState = dto.state ?? this.getCookieOauthState(headers);
        if (!expectedState?.length) {
            throw new BadRequestException('OAuth state is missing');
        }
        const codeVerifier = dto.codeVerifier ?? this.getCookieCodeVerifier(headers);
        if (!codeVerifier?.length) {
            throw new BadRequestException('OAuth code verifier is missing');
        }
        const { oauth } = await this.getConfig({ withCache: false });
        const { rawProfile, sid, idToken } = await this.oauthRepository.getProfileAndOAuthSid(oauth, dto.url, expectedState, codeVerifier);
        const { sub: oauthId } = this.parseOAuthClaims(rawProfile, oauth);
        const duplicate = await this.userRepository.getByOAuthId(oauthId);
        if (duplicate && duplicate.id !== auth.user.id) {
            this.logger.warn(`OAuth link account failed: sub is already linked to another user (${duplicate.email}).`);
            throw new BadRequestException('This OAuth account has already been linked to another user.');
        }
        if (auth.session && (sid || idToken)) {
            await this.sessionRepository.update(auth.session.id, {
                oauthSid: sid,
                oauthBearerToken: idToken,
            });
        }
        const user = await this.userRepository.update(auth.user.id, { oauthId });
        return mapUserAdmin(user);
    }
    async unlink(auth) {
        if (auth.session) {
            await this.sessionRepository.update(auth.session.id, { oauthSid: null, oauthBearerToken: null });
        }
        const user = await this.userRepository.update(auth.user.id, { oauthId: null });
        return mapUserAdmin(user);
    }
    async getLogoutEndpoint(authType, oauthBearerToken) {
        if (authType !== AuthType.OAuth) {
            return LOGIN_URL;
        }
        const config = await this.getConfig({ withCache: false });
        if (!config.oauth.enabled) {
            return LOGIN_URL;
        }
        const endSessionEndpoint = config.oauth.endSessionEndpoint || (await this.oauthRepository.getLogoutEndpoint(config.oauth));
        if (!endSessionEndpoint) {
            return LOGIN_URL;
        }
        const url = new URL(endSessionEndpoint);
        if (oauthBearerToken) {
            url.searchParams.set('id_token_hint', oauthBearerToken);
        }
        return url.href;
    }
    getBearerToken(headers) {
        const [type, token] = (headers.authorization || '').split(' ', 2);
        if (type.toLowerCase() === 'bearer') {
            return token;
        }
        return null;
    }
    getCookieToken(headers) {
        const cookies = parseCookie(headers.cookie || '');
        return cookies[ImmichCookie.AccessToken] || null;
    }
    getCookieOauthState(headers) {
        const cookies = parseCookie(headers.cookie || '');
        return cookies[ImmichCookie.OAuthState] || null;
    }
    getCookieCodeVerifier(headers) {
        const cookies = parseCookie(headers.cookie || '');
        return cookies[ImmichCookie.OAuthCodeVerifier] || null;
    }
    async validateSharedLinkKey(key) {
        key = Array.isArray(key) ? key[0] : key;
        const bytes = Buffer.from(key, key.length === 100 ? 'hex' : 'base64url');
        const sharedLink = await this.sharedLinkRepository.getByKey(bytes);
        if (!this.isValidSharedLink(sharedLink)) {
            throw new UnauthorizedException('Invalid share key');
        }
        return { user: sharedLink.user, sharedLink };
    }
    async validateSharedLinkSlug(slug) {
        slug = Array.isArray(slug) ? slug[0] : slug;
        const sharedLink = await this.sharedLinkRepository.getBySlug(slug);
        if (!this.isValidSharedLink(sharedLink)) {
            throw new UnauthorizedException('Invalid share slug');
        }
        return { user: sharedLink.user, sharedLink };
    }
    isValidSharedLink(sharedLink) {
        return !!sharedLink?.user && (!sharedLink.expiresAt || new Date(sharedLink.expiresAt) > new Date());
    }
    async validateApiKey(key) {
        const hashed = this.cryptoRepository.hashSha256(key);
        const apiKey = await this.apiKeyRepository.getKey(hashed);
        if (apiKey?.user) {
            return {
                user: apiKey.user,
                apiKey,
            };
        }
        throw new UnauthorizedException('Invalid API key');
    }
    validateSecret(inputSecret, existingHash) {
        if (!existingHash) {
            return false;
        }
        return this.cryptoRepository.compareBcrypt(inputSecret, existingHash);
    }
    async validateSession(token, headers) {
        const hashed = this.cryptoRepository.hashSha256(token);
        const session = await this.sessionRepository.getByToken(hashed);
        if (session?.user) {
            const { appVersion, deviceOS, deviceType } = getUserAgentDetails(headers);
            const now = DateTime.now();
            const updatedAt = DateTime.fromJSDate(session.updatedAt);
            const diff = now.diff(updatedAt, ['hours']);
            if (diff.hours > 1 || appVersion !== session.appVersion) {
                await this.sessionRepository.update(session.id, {
                    id: session.id,
                    updatedAt: new Date(),
                    appVersion,
                    deviceOS,
                    deviceType,
                });
            }
            let hasElevatedPermission = false;
            if (session.pinExpiresAt) {
                const pinExpiresAt = DateTime.fromJSDate(session.pinExpiresAt);
                hasElevatedPermission = pinExpiresAt > now;
                if (hasElevatedPermission && now.plus({ minutes: 5 }) > pinExpiresAt) {
                    await this.sessionRepository.update(session.id, {
                        pinExpiresAt: DateTime.now().plus({ minutes: 5 }).toJSDate(),
                    });
                }
            }
            return {
                user: session.user,
                session: {
                    id: session.id,
                    hasElevatedPermission,
                },
            };
        }
        throw new UnauthorizedException('Invalid user token');
    }
    async unlockSession(auth, dto) {
        if (!auth.session) {
            throw new BadRequestException('This endpoint can only be used with a session token');
        }
        const user = await this.userRepository.getForPinCode(auth.user.id);
        this.validatePinCode(user, { pinCode: dto.pinCode });
        await this.sessionRepository.update(auth.session.id, {
            pinExpiresAt: DateTime.now().plus({ minutes: 15 }).toJSDate(),
        });
    }
    async lockSession(auth) {
        if (!auth.session) {
            throw new BadRequestException('This endpoint can only be used with a session token');
        }
        await this.sessionRepository.update(auth.session.id, { pinExpiresAt: null });
    }
    async syncOAuthClaims(user, profile, oauth) {
        const updates = {};
        if (oauth.storageLabelClaim !== defaults.oauth.storageLabelClaim &&
            profile.immich_storage_label !== undefined &&
            profile.immich_storage_label !== user.storageLabel) {
            const duplicate = profile.immich_storage_label
                ? await this.userRepository.getByStorageLabel(profile.immich_storage_label)
                : undefined;
            if (duplicate && duplicate.id !== user.id) {
                this.logger.warn(`Unable to sync OAuth storage label for user ${user.id}: label already in use`);
            }
            else {
                updates.storageLabel = profile.immich_storage_label;
            }
        }
        if (profile.immich_quota_bytes !== undefined && profile.immich_quota_bytes !== user.quotaSizeInBytes) {
            updates.quotaSizeInBytes = profile.immich_quota_bytes;
        }
        if (Object.keys(updates).length === 0) {
            return user;
        }
        if (updates.quotaSizeInBytes) {
            await this.userRepository.syncUsage(user.id);
        }
        return this.userRepository.update(user.id, { ...updates, updatedAt: new Date() });
    }
    resolveRedirectUri({ mobileRedirectUri, mobileOverrideEnabled }, url) {
        if (mobileOverrideEnabled && mobileRedirectUri) {
            return url.replace(/app\.immich:\/+oauth-callback/, () => mobileRedirectUri);
        }
        return url;
    }
    async getAuthStatus(auth) {
        const user = await this.userRepository.getForPinCode(auth.user.id);
        if (!user) {
            throw new UnauthorizedException();
        }
        const session = auth.session ? await this.sessionRepository.get(auth.session.id) : undefined;
        return {
            pinCode: !!user.pinCode,
            password: !!user.password,
            isElevated: !!auth.session?.hasElevatedPermission,
            expiresAt: session?.expiresAt?.toISOString(),
            pinExpiresAt: session?.pinExpiresAt?.toISOString(),
        };
    }
};
AuthService = __decorate([
    Injectable()
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map