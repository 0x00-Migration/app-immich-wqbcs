import * as openapi from "@nestjs/swagger";
import { createZodDto } from 'nestjs-zod';
import z from 'zod';
import { isoDatetimeToDate } from "../validation.js";
const PasskeyRegistrationOptionsSchema = z
    .looseRecord(z.string(), z.any())
    .describe("Response returned by @simplewebauthn/server's `generateRegistrationOptions`")
    .meta({ id: 'PasskeyRegistrationOptionsDto' });
const PasskeyAuthenticationOptionsSchema = z
    .looseRecord(z.string(), z.any())
    .describe("Response returned by @simplewebauthn/server's `generateAuthenticationOptions`")
    .meta({ id: 'PasskeyAuthenticationOptionsDto' });
const PasskeyRegistrationFinishSchema = z
    .object({
    name: z.string().optional().describe('Passkey name'),
    response: z.unknown().describe("Response returned by @simplewebauthn/browser's `startAuthentication()`"),
})
    .meta({ id: 'PasskeyRegistrationFinishDto' });
const PasskeyAuthenticationFinishSchema = z
    .object({
    response: z
        .looseObject({
        id: z.base64url().describe('Credential ID'),
        response: z.looseObject({ userHandle: z.base64url().optional().describe('User handle') }),
    })
        .describe("Response returned by @simplewebauthn/browser's `startAuthentication()`"),
})
    .meta({ id: 'PasskeyAuthenticationFinishDto' });
const PasskeySearchSchema = z
    .object({
    id: z.uuidv4().optional().describe('Filter by passkey ID'),
})
    .meta({ id: 'PasskeySearchDto' });
const PasskeyUpdateSchema = z
    .object({
    name: z.string().min(1).nullable().describe('Passkey name'),
})
    .meta({ id: 'PasskeyUpdateDto' });
const PasskeyResponseSchema = z
    .object({
    id: z.uuidv4().describe('Passkey ID'),
    name: z.string().nullable().describe('Passkey name'),
    createdAt: isoDatetimeToDate.describe('Creation date'),
    updatedAt: isoDatetimeToDate.describe('Last update date'),
    usedAt: isoDatetimeToDate.nullable().describe('Last used date'),
})
    .meta({ id: 'PasskeyResponseDto' });
export class PasskeyRegistrationOptionsDto extends createZodDto(PasskeyRegistrationOptionsSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class PasskeyAuthenticationOptionsDto extends createZodDto(PasskeyAuthenticationOptionsSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class PasskeyRegistrationFinishDto extends createZodDto(PasskeyRegistrationFinishSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class PasskeyAuthenticationFinishDto extends createZodDto(PasskeyAuthenticationFinishSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class PasskeySearchDto extends createZodDto(PasskeySearchSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class PasskeyUpdateDto extends createZodDto(PasskeyUpdateSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class PasskeyResponseDto extends createZodDto(PasskeyResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export const mapPasskey = (passkey) => ({
    id: passkey.id,
    name: passkey.name,
    createdAt: passkey.createdAt,
    updatedAt: passkey.updatedAt,
    usedAt: passkey.usedAt,
});
//# sourceMappingURL=passkey.dto.js.map