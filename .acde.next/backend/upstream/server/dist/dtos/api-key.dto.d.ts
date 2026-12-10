import z from 'zod';
import { Permission } from "../enum.js";
declare const ApiKeyCreateDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    permissions: z.ZodArray<z.ZodEnum<typeof Permission>>;
}, z.z.core.$strip>, false>;
export declare class ApiKeyCreateDto extends ApiKeyCreateDto_base {
}
declare const ApiKeyUpdateDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    permissions: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof Permission>>>;
}, z.z.core.$strip>, false>;
export declare class ApiKeyUpdateDto extends ApiKeyUpdateDto_base {
}
declare const ApiKeyResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    id: z.ZodUUID;
    name: z.ZodString;
    createdAt: z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>;
    updatedAt: z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>;
    permissions: z.ZodArray<z.ZodEnum<typeof Permission>>;
}, z.z.core.$strip>, false>;
export declare class ApiKeyResponseDto extends ApiKeyResponseDto_base {
}
declare const ApiKeyCreateResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    secret: z.ZodString;
    apiKey: z.ZodObject<{
        id: z.ZodUUID;
        name: z.ZodString;
        createdAt: z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>;
        updatedAt: z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>;
        permissions: z.ZodArray<z.ZodEnum<typeof Permission>>;
    }, z.z.core.$strip>;
    id: z.ZodUUID;
    name: z.ZodString;
    createdAt: z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>;
    updatedAt: z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>;
    permissions: z.ZodArray<z.ZodEnum<typeof Permission>>;
}, z.z.core.$strip>, false>;
export declare class ApiKeyCreateResponseDto extends ApiKeyCreateResponseDto_base {
}
export {};
