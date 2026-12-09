import z from 'zod';
declare const DatabaseBackupListResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    backups: z.ZodArray<z.ZodObject<{
        filename: z.ZodString;
        filesize: z.ZodInt;
        timezone: z.ZodString;
    }, z.z.core.$strip>>;
}, z.z.core.$strip>, false>;
export declare class DatabaseBackupListResponseDto extends DatabaseBackupListResponseDto_base {
}
declare const DatabaseBackupUploadDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    file: z.ZodOptional<z.ZodFile>;
}, z.z.core.$strip>, false>;
export declare class DatabaseBackupUploadDto extends DatabaseBackupUploadDto_base {
}
declare const DatabaseBackupDeleteDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    backups: z.ZodArray<z.ZodString>;
}, z.z.core.$strip>, false>;
export declare class DatabaseBackupDeleteDto extends DatabaseBackupDeleteDto_base {
}
export {};
