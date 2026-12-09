import z from 'zod';
import { Passkey } from "../database.js";
declare const PasskeyRegistrationOptionsDto_base: import("nestjs-zod").ZodDto<z.ZodRecord<z.ZodString, z.ZodAny>, false>;
export declare class PasskeyRegistrationOptionsDto extends PasskeyRegistrationOptionsDto_base {
}
declare const PasskeyAuthenticationOptionsDto_base: import("nestjs-zod").ZodDto<z.ZodRecord<z.ZodString, z.ZodAny>, false>;
export declare class PasskeyAuthenticationOptionsDto extends PasskeyAuthenticationOptionsDto_base {
}
declare const PasskeyRegistrationFinishDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    response: z.ZodUnknown;
}, z.z.core.$strip>, false>;
export declare class PasskeyRegistrationFinishDto extends PasskeyRegistrationFinishDto_base {
}
declare const PasskeyAuthenticationFinishDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    response: z.ZodObject<{
        id: z.ZodBase64URL;
        response: z.ZodObject<{
            userHandle: z.ZodOptional<z.ZodBase64URL>;
        }, z.z.core.$loose>;
    }, z.z.core.$loose>;
}, z.z.core.$strip>, false>;
export declare class PasskeyAuthenticationFinishDto extends PasskeyAuthenticationFinishDto_base {
}
declare const PasskeySearchDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    id: z.ZodOptional<z.ZodUUID>;
}, z.z.core.$strip>, false>;
export declare class PasskeySearchDto extends PasskeySearchDto_base {
}
declare const PasskeyUpdateDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    name: z.ZodNullable<z.ZodString>;
}, z.z.core.$strip>, false>;
export declare class PasskeyUpdateDto extends PasskeyUpdateDto_base {
}
declare const PasskeyResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    id: z.ZodUUID;
    name: z.ZodNullable<z.ZodString>;
    createdAt: z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>;
    updatedAt: z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>;
    usedAt: z.ZodNullable<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
}, z.z.core.$strip>, false>;
export declare class PasskeyResponseDto extends PasskeyResponseDto_base {
}
export declare const mapPasskey: (passkey: Passkey) => PasskeyResponseDto;
export {};
