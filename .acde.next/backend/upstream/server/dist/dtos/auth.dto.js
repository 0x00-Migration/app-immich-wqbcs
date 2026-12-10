import * as openapi from "@nestjs/swagger";
import { createZodDto } from 'nestjs-zod';
import sanitize from 'sanitize-filename';
import z from 'zod';
import { UserMetadataKey } from "../enum.js";
import { HumanReadableSize } from "../utils/bytes.js";
import { toEmail } from "../validation.js";
export const pinCodeRegex = /^\d{6}$/;
export const isMetadataHidden = (auth) => !!auth?.sharedLink && !auth.sharedLink.showExif;
export const isEditedOnly = (auth, edited = false) => !!auth.sharedLink || edited;
const storageLabelClaimSchema = z
    .string()
    .optional()
    .transform((label) => {
    if (label === undefined) {
        return;
    }
    return label ? sanitize(label) : null;
})
    .catch(undefined);
const quotaSizeInBytesSchema = z.coerce
    .number()
    .int()
    .min(-1)
    .nullable()
    .optional()
    .transform((quota) => {
    if (quota === undefined) {
        return;
    }
    return quota === null || quota === -1 ? null : quota * HumanReadableSize.GiB;
})
    .catch(undefined);
export const OAuthProfileSchema = z.object({
    defaults: z.object({
        immich_quota_bytes: quotaSizeInBytesSchema,
    }),
    sub: z.string(),
    email: z.string().trim().toLowerCase().optional().catch(undefined),
    email_verified: z.coerce.boolean().optional().catch(undefined),
    name: z.string().trim().optional().catch(undefined),
    given_name: z.string().trim().optional().catch(undefined),
    family_name: z.string().trim().optional().catch(undefined),
    preferred_username: z.string().trim().optional().catch(undefined),
    picture: z.string().optional().catch(undefined),
    immich_storage_label: storageLabelClaimSchema,
    immich_quota_bytes: quotaSizeInBytesSchema,
    immich_role: z
        .union([z.string(), z.array(z.string())])
        .optional()
        .transform((value) => {
        if (!value) {
            return;
        }
        const roles = Array.isArray(value) ? value : [value];
        if (roles.includes('admin')) {
            return 'admin';
        }
        return 'user';
    })
        .catch(undefined),
});
const LoginCredentialSchema = z
    .object({
    email: toEmail.describe('User email').meta({ example: 'testuser@email.com' }),
    password: z.string().describe('User password').meta({ example: 'password' }),
})
    .meta({ id: 'LoginCredentialDto' });
const LoginResponseSchema = z
    .object({
    accessToken: z.string().describe('Access token'),
    userId: z.uuidv4().describe('User ID'),
    userEmail: toEmail.describe('User email'),
    name: z.string().describe('User name'),
    profileImagePath: z.string().describe('Profile image path'),
    isAdmin: z.boolean().describe('Is admin user'),
    shouldChangePassword: z.boolean().describe('Should change password'),
    isOnboarded: z.boolean().describe('Is onboarded'),
})
    .meta({ id: 'LoginResponseDto' });
export function mapLoginResponse(entity, accessToken) {
    const onboardingMetadata = entity.metadata.find((item) => item.key === UserMetadataKey.Onboarding)?.value;
    return {
        accessToken,
        userId: entity.id,
        userEmail: entity.email,
        name: entity.name,
        isAdmin: entity.isAdmin,
        profileImagePath: entity.profileImagePath,
        shouldChangePassword: entity.shouldChangePassword,
        isOnboarded: onboardingMetadata?.isOnboarded ?? false,
    };
}
const LogoutResponseSchema = z
    .object({
    successful: z.boolean().describe('Logout successful'),
    redirectUri: z.string().describe('Redirect URI'),
})
    .meta({ id: 'LogoutResponseDto' });
const SignUpSchema = LoginCredentialSchema.extend({
    name: z.string().describe('User name').meta({ example: 'Admin' }),
}).meta({ id: 'SignUpDto' });
const ChangePasswordSchema = z
    .object({
    password: z.string().describe('Current password').meta({ example: 'password' }),
    newPassword: z.string().min(8).describe('New password (min 8 characters)').meta({ example: 'password' }),
    invalidateSessions: z.boolean().default(false).optional().describe('Invalidate all other sessions'),
})
    .meta({ id: 'ChangePasswordDto' });
const PinCodeSetupSchema = z
    .object({
    pinCode: z.string().regex(pinCodeRegex).describe('PIN code (4-6 digits)').meta({ example: '123456' }),
})
    .meta({ id: 'PinCodeSetupDto' });
const PinCodeResetSchema = z.object({
    pinCode: z.string().regex(pinCodeRegex).optional().describe('New PIN code (4-6 digits)').meta({ example: '123456' }),
    password: z
        .string()
        .optional()
        .describe('User password (required if PIN code is not provided)')
        .meta({ example: 'password' }),
});
const SessionUnlockSchema = PinCodeResetSchema.meta({ id: 'SessionUnlockDto' });
const PinCodeChangeSchema = PinCodeResetSchema.extend({
    newPinCode: z.string().regex(pinCodeRegex).describe('New PIN code (4-6 digits)'),
}).meta({ id: 'PinCodeChangeDto' });
const ValidateAccessTokenResponseSchema = z
    .object({
    authStatus: z.boolean().describe('Authentication status'),
})
    .meta({ id: 'ValidateAccessTokenResponseDto' });
const OAuthCallbackSchema = z
    .object({
    url: z.string().min(1).describe('OAuth callback URL'),
    state: z.string().optional().describe('OAuth state parameter'),
    codeVerifier: z.string().optional().describe('OAuth code verifier (PKCE)'),
})
    .meta({ id: 'OAuthCallbackDto' });
const OAuthConfigSchema = z
    .object({
    redirectUri: z.string().describe('OAuth redirect URI'),
    state: z.string().optional().describe('OAuth state parameter'),
    codeChallenge: z.string().optional().describe('OAuth code challenge (PKCE)'),
})
    .meta({ id: 'OAuthConfigDto' });
const OAuthAuthorizeResponseSchema = z
    .object({
    url: z.string().describe('OAuth authorization URL'),
})
    .meta({ id: 'OAuthAuthorizeResponseDto' });
const OAuthBackchannelLogoutSchema = z
    .object({ logout_token: z.string().describe('OAuth logout token') })
    .meta({ id: 'OAuthBackchannelLogoutDto' });
const AuthStatusResponseSchema = z
    .object({
    pinCode: z.boolean().describe('Has PIN code set'),
    password: z.boolean().describe('Has password set'),
    isElevated: z.boolean().describe('Is elevated session'),
    expiresAt: z.string().optional().describe('Session expiration date'),
    pinExpiresAt: z.string().optional().describe('PIN expiration date'),
})
    .meta({ id: 'AuthStatusResponseDto' });
export class LoginCredentialDto extends createZodDto(LoginCredentialSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class LoginResponseDto extends createZodDto(LoginResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class LogoutResponseDto extends createZodDto(LogoutResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class SignUpDto extends createZodDto(SignUpSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class ChangePasswordDto extends createZodDto(ChangePasswordSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class PinCodeSetupDto extends createZodDto(PinCodeSetupSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class PinCodeResetDto extends createZodDto(PinCodeResetSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class SessionUnlockDto extends createZodDto(SessionUnlockSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class PinCodeChangeDto extends createZodDto(PinCodeChangeSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class ValidateAccessTokenResponseDto extends createZodDto(ValidateAccessTokenResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class OAuthCallbackDto extends createZodDto(OAuthCallbackSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class OAuthConfigDto extends createZodDto(OAuthConfigSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class OAuthAuthorizeResponseDto extends createZodDto(OAuthAuthorizeResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class OAuthBackchannelLogoutDto extends createZodDto(OAuthBackchannelLogoutSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class AuthStatusResponseDto extends createZodDto(AuthStatusResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
//# sourceMappingURL=auth.dto.js.map