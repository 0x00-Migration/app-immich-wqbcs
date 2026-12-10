import z from 'zod';
declare const DownloadInfoDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    assetIds: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
    albumId: z.ZodOptional<z.ZodUUID>;
    userId: z.ZodOptional<z.ZodUUID>;
    archiveSize: z.ZodOptional<z.ZodInt>;
}, z.z.core.$strip>, false>;
export declare class DownloadInfoDto extends DownloadInfoDto_base {
}
declare const DownloadResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    totalSize: z.ZodInt;
    archives: z.ZodArray<z.ZodObject<{
        size: z.ZodInt;
        assetIds: z.ZodArray<z.ZodUUID>;
    }, z.z.core.$strip>>;
}, z.z.core.$strip>, false>;
export declare class DownloadResponseDto extends DownloadResponseDto_base {
}
declare const DownloadArchiveInfo_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    size: z.ZodInt;
    assetIds: z.ZodArray<z.ZodUUID>;
}, z.z.core.$strip>, false>;
export declare class DownloadArchiveInfo extends DownloadArchiveInfo_base {
}
declare const DownloadArchiveDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    assetIds: z.ZodNonOptional<z.ZodPreprocess<z.ZodArray<z.ZodUUID>>>;
    edited: z.ZodOptional<z.ZodPreprocess<z.ZodBoolean>>;
    archiveName: z.ZodOptional<z.ZodString>;
}, z.z.core.$strip>, false>;
export declare class DownloadArchiveDto extends DownloadArchiveDto_base {
}
export {};
