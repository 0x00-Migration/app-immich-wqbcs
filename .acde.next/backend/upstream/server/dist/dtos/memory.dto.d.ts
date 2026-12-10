import z from 'zod';
import { Memory } from "../database.js";
import { AuthDto } from "./auth.dto.js";
import { MemoryType } from "../enum.js";
declare const MemorySearchDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    id: z.ZodOptional<z.ZodUUID>;
    type: z.ZodOptional<z.ZodEnum<typeof MemoryType>>;
    for: z.ZodOptional<z.ZodCodec<z.z.ZodISODate, z.ZodDate>>;
    isTrashed: z.ZodOptional<z.ZodCodec<z.ZodString, z.ZodBoolean>>;
    isSaved: z.ZodOptional<z.ZodCodec<z.ZodString, z.ZodBoolean>>;
    isUpcoming: z.ZodOptional<z.ZodCodec<z.ZodString, z.ZodBoolean>>;
    size: z.ZodOptional<z.z.ZodCoercedNumber<unknown>>;
    page: z.ZodOptional<z.z.ZodCoercedNumber<unknown>>;
    order: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetOrderWithRandom>>;
}, z.z.core.$strip>, false>;
export declare class MemorySearchDto extends MemorySearchDto_base {
}
declare const MemoryUpdateDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    isSaved: z.ZodOptional<z.ZodBoolean>;
    seenAt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    memoryAt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
}, z.z.core.$strip>, false>;
export declare class MemoryUpdateDto extends MemoryUpdateDto_base {
}
declare const MemoryCreateDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    type: z.ZodEnum<typeof MemoryType>;
    data: z.ZodObject<{
        year: z.ZodInt;
        personId: z.ZodOptional<z.ZodUUID>;
        personName: z.ZodOptional<z.ZodString>;
    }, z.z.core.$strip>;
    memoryAt: z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>;
    assetIds: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
    isSaved: z.ZodOptional<z.ZodBoolean>;
    seenAt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    showAt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    hideAt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
}, z.z.core.$strip>, false>;
export declare class MemoryCreateDto extends MemoryCreateDto_base {
}
declare const MemoryStatisticsResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    total: z.ZodInt;
}, z.z.core.$strip>, false>;
export declare class MemoryStatisticsResponseDto extends MemoryStatisticsResponseDto_base {
}
declare const MemoryResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    id: z.ZodUUID;
    createdAt: z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>;
    updatedAt: z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>;
    deletedAt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    memoryAt: z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>;
    seenAt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    showAt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    hideAt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    ownerId: z.ZodUUID;
    type: z.ZodEnum<typeof MemoryType>;
    data: z.ZodObject<{
        year: z.ZodInt;
        personId: z.ZodOptional<z.ZodUUID>;
        personName: z.ZodOptional<z.ZodString>;
    }, z.z.core.$strip>;
    isSaved: z.ZodBoolean;
    assets: z.ZodArray<z.ZodObject<{
        id: z.ZodUUID;
        type: z.ZodEnum<typeof import("../enum.js").AssetType>;
        thumbhash: z.ZodNullable<z.ZodString>;
        originalMimeType: z.ZodOptional<z.ZodString>;
        localDateTime: z.ZodString;
        duration: z.ZodNullable<z.ZodInt32>;
        livePhotoVideoId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        hasMetadata: z.ZodBoolean;
        width: z.ZodNullable<z.ZodInt>;
        height: z.ZodNullable<z.ZodInt>;
        createdAt: z.ZodString;
        ownerId: z.ZodUUID;
        owner: z.ZodOptional<z.ZodObject<{
            id: z.ZodUUID;
            name: z.ZodString;
            email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
            profileImagePath: z.ZodString;
            avatarColor: z.ZodEnum<typeof import("../enum.js").UserAvatarColor>;
            profileChangedAt: z.ZodString;
        }, z.z.core.$strip>>;
        libraryId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        originalPath: z.ZodString;
        originalFileName: z.ZodString;
        fileCreatedAt: z.ZodString;
        fileModifiedAt: z.ZodString;
        updatedAt: z.ZodString;
        isFavorite: z.ZodBoolean;
        isArchived: z.ZodBoolean;
        isTrashed: z.ZodBoolean;
        isOffline: z.ZodBoolean;
        visibility: z.ZodEnum<typeof import("../enum.js").AssetVisibility>;
        exifInfo: z.ZodOptional<z.ZodObject<{
            make: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
            model: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
            exifImageWidth: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodInt>>>;
            exifImageHeight: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodInt>>>;
            fileSizeInByte: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodInt>>>;
            orientation: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
            dateTimeOriginal: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
            modifyDate: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
            timeZone: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
            lensModel: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
            fNumber: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
            focalLength: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
            iso: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodInt>>>;
            exposureTime: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
            latitude: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
            longitude: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
            city: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
            state: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
            country: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
            description: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
            projectionType: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
            rating: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodInt>>>;
        }, z.z.core.$strip>>;
        tags: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodUUID;
            parentId: z.ZodOptional<z.ZodString>;
            name: z.ZodString;
            value: z.ZodString;
            createdAt: z.ZodString;
            updatedAt: z.ZodString;
            color: z.ZodOptional<z.ZodString>;
        }, z.z.core.$strip>>>;
        people: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodUUID;
            name: z.ZodString;
            birthDate: z.ZodNullable<z.ZodString>;
            thumbnailPath: z.ZodString;
            isHidden: z.ZodBoolean;
            updatedAt: z.ZodOptional<z.ZodString>;
            isFavorite: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
            otherPeople: z.ZodArray<z.ZodObject<{
                sharedById: z.ZodUUID;
                name: z.ZodString;
                birthDate: z.ZodNullable<z.ZodString>;
                role: z.ZodEnum<typeof import("./person.dto.js").PersonUserRole>;
            }, z.z.core.$strip>>;
            sharedBy: z.ZodArray<z.ZodObject<{
                id: z.ZodUUID;
                name: z.ZodString;
                email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
                profileImagePath: z.ZodString;
                avatarColor: z.ZodEnum<typeof import("../enum.js").UserAvatarColor>;
                profileChangedAt: z.ZodString;
                role: z.ZodEnum<typeof import("./person.dto.js").PersonUserRole>;
            }, z.z.core.$strip>>;
            sharedWith: z.ZodArray<z.ZodObject<{
                id: z.ZodUUID;
                name: z.ZodString;
                email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
                profileImagePath: z.ZodString;
                avatarColor: z.ZodEnum<typeof import("../enum.js").UserAvatarColor>;
                profileChangedAt: z.ZodString;
                role: z.ZodEnum<typeof import("./person.dto.js").PersonUserRole>;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>>>;
        checksum: z.ZodString;
        stack: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            id: z.ZodUUID;
            primaryAssetId: z.ZodUUID;
            assetCount: z.ZodInt;
        }, z.z.core.$strip>>>;
        duplicateId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        resized: z.ZodOptional<z.ZodBoolean>;
        isEdited: z.ZodBoolean;
    }, z.z.core.$strip>>;
}, z.z.core.$strip>, false>;
export declare class MemoryResponseDto extends MemoryResponseDto_base {
}
export declare const mapMemory: (entity: Memory, auth: AuthDto) => MemoryResponseDto;
export {};
