import { type GenerateAuthenticationOptionsOpts, type GenerateRegistrationOptionsOpts, type VerifyAuthenticationResponseOpts, type VerifyRegistrationResponseOpts } from '@simplewebauthn/server';
export declare class WebAuthnRepository {
    generateRegistrationOptions(options: GenerateRegistrationOptionsOpts): Promise<import("@simplewebauthn/server").PublicKeyCredentialCreationOptionsJSON>;
    verifyRegistrationResponse(options: VerifyRegistrationResponseOpts): Promise<import("@simplewebauthn/server").VerifiedRegistrationResponse>;
    generateAuthenticationOptions(options: GenerateAuthenticationOptionsOpts): Promise<import("@simplewebauthn/server").PublicKeyCredentialRequestOptionsJSON>;
    verifyAuthenticationResponse(options: VerifyAuthenticationResponseOpts): Promise<import("@simplewebauthn/server").VerifiedAuthenticationResponse>;
}
