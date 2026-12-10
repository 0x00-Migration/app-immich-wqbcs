import z from 'zod';
import { AssetFace, Person, User } from "../database.js";
import { AssetEditActionItem } from "./editing.dto.js";
import type { ImageDimensions, MaybeDehydrated } from "../types.js";
export declare enum PersonUserRole {
    Read = "read",
    Write = "write",
    Admin = "admin"
}
export declare enum PeopleUsersUpsertType {
    Everyone = "everyone"
}
export declare const PersonResponseSchema: z.ZodObject<{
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
        role: z.ZodEnum<typeof PersonUserRole>;
    }, z.z.core.$strip>>;
    sharedBy: z.ZodArray<z.ZodObject<{
        id: z.ZodUUID;
        name: z.ZodString;
        email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
        profileImagePath: z.ZodString;
        avatarColor: z.ZodEnum<typeof import("../enum.js").UserAvatarColor>;
        profileChangedAt: z.ZodString;
        role: z.ZodEnum<typeof PersonUserRole>;
    }, z.z.core.$strip>>;
    sharedWith: z.ZodArray<z.ZodObject<{
        id: z.ZodUUID;
        name: z.ZodString;
        email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
        profileImagePath: z.ZodString;
        avatarColor: z.ZodEnum<typeof import("../enum.js").UserAvatarColor>;
        profileChangedAt: z.ZodString;
        role: z.ZodEnum<typeof PersonUserRole>;
    }, z.z.core.$strip>>;
}, z.z.core.$strip>;
declare const PersonCreateDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    birthDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    isHidden: z.ZodOptional<z.ZodBoolean>;
    isFavorite: z.ZodOptional<z.ZodBoolean>;
    color: z.ZodOptional<z.ZodNullable<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>>>;
}, z.z.core.$strip>, false>;
export declare class PersonCreateDto extends PersonCreateDto_base {
}
declare const PersonUpdateDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    birthDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    isHidden: z.ZodOptional<z.ZodBoolean>;
    isFavorite: z.ZodOptional<z.ZodBoolean>;
    color: z.ZodOptional<z.ZodNullable<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>>>;
    featureFaceAssetId: z.ZodOptional<z.ZodUUID>;
    userId: z.ZodOptional<z.ZodUUID>;
}, z.z.core.$strip>, false>;
export declare class PersonUpdateDto extends PersonUpdateDto_base {
}
declare const PersonDeleteDto_base: import("nestjs-zod").ZodDto<z.ZodDefault<z.ZodObject<{
    userId: z.ZodOptional<z.ZodString>;
}, z.z.core.$strip>>, false>;
export declare class PersonDeleteDto extends PersonDeleteDto_base {
}
declare const PeopleDeleteDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    ids: z.ZodArray<z.ZodUUID>;
    userId: z.ZodOptional<z.ZodString>;
}, z.z.core.$strip>, false>;
export declare class PeopleDeleteDto extends PeopleDeleteDto_base {
}
declare const PeopleUpdateDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    people: z.ZodArray<z.ZodObject<{
        name: z.ZodOptional<z.ZodString>;
        birthDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        isHidden: z.ZodOptional<z.ZodBoolean>;
        isFavorite: z.ZodOptional<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodNullable<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>>>;
        featureFaceAssetId: z.ZodOptional<z.ZodUUID>;
        userId: z.ZodOptional<z.ZodUUID>;
        id: z.ZodUUID;
    }, z.z.core.$strip>>;
}, z.z.core.$strip>, false>;
export declare class PeopleUpdateDto extends PeopleUpdateDto_base {
}
declare const MergePersonDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    ids: z.ZodArray<z.ZodUUID>;
}, z.z.core.$strip>, false>;
export declare class MergePersonDto extends MergePersonDto_base {
}
declare const PersonSearchDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    withHidden: z.ZodOptional<z.ZodCodec<z.ZodString, z.ZodBoolean>>;
    closestPersonId: z.ZodOptional<z.ZodUUID>;
    closestAssetId: z.ZodOptional<z.ZodUUID>;
    page: z.ZodDefault<z.z.ZodCoercedNumber<unknown>>;
    size: z.ZodDefault<z.z.ZodCoercedNumber<unknown>>;
    sharedById: z.ZodOptional<z.ZodUUID>;
    sharedWithId: z.ZodOptional<z.ZodUUID>;
    isFavorite: z.ZodOptional<z.ZodCodec<z.ZodString, z.ZodBoolean>>;
    isHidden: z.ZodOptional<z.ZodCodec<z.ZodString, z.ZodBoolean>>;
    name: z.ZodOptional<z.ZodString>;
}, z.z.core.$strip>, false>;
export declare class PersonSearchDto extends PersonSearchDto_base {
}
declare const PersonResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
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
        role: z.ZodEnum<typeof PersonUserRole>;
    }, z.z.core.$strip>>;
    sharedBy: z.ZodArray<z.ZodObject<{
        id: z.ZodUUID;
        name: z.ZodString;
        email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
        profileImagePath: z.ZodString;
        avatarColor: z.ZodEnum<typeof import("../enum.js").UserAvatarColor>;
        profileChangedAt: z.ZodString;
        role: z.ZodEnum<typeof PersonUserRole>;
    }, z.z.core.$strip>>;
    sharedWith: z.ZodArray<z.ZodObject<{
        id: z.ZodUUID;
        name: z.ZodString;
        email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
        profileImagePath: z.ZodString;
        avatarColor: z.ZodEnum<typeof import("../enum.js").UserAvatarColor>;
        profileChangedAt: z.ZodString;
        role: z.ZodEnum<typeof PersonUserRole>;
    }, z.z.core.$strip>>;
}, z.z.core.$strip>, false>;
export declare class PersonResponseDto extends PersonResponseDto_base {
}
declare const PeopleUserResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    id: z.ZodUUID;
    name: z.ZodString;
    email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
    profileImagePath: z.ZodString;
    avatarColor: z.ZodEnum<typeof import("../enum.js").UserAvatarColor>;
    profileChangedAt: z.ZodString;
    role: z.ZodEnum<typeof PersonUserRole>;
}, z.z.core.$strip>, false>;
export declare class PeopleUserResponseDto extends PeopleUserResponseDto_base {
}
declare const AssetFaceResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    id: z.ZodUUID;
    imageHeight: z.ZodInt;
    imageWidth: z.ZodInt;
    boundingBoxX1: z.ZodInt;
    boundingBoxX2: z.ZodInt;
    boundingBoxY1: z.ZodInt;
    boundingBoxY2: z.ZodInt;
    sourceType: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").SourceType>>;
    person: z.ZodNullable<z.ZodObject<{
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
            role: z.ZodEnum<typeof PersonUserRole>;
        }, z.z.core.$strip>>;
        sharedBy: z.ZodArray<z.ZodObject<{
            id: z.ZodUUID;
            name: z.ZodString;
            email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
            profileImagePath: z.ZodString;
            avatarColor: z.ZodEnum<typeof import("../enum.js").UserAvatarColor>;
            profileChangedAt: z.ZodString;
            role: z.ZodEnum<typeof PersonUserRole>;
        }, z.z.core.$strip>>;
        sharedWith: z.ZodArray<z.ZodObject<{
            id: z.ZodUUID;
            name: z.ZodString;
            email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
            profileImagePath: z.ZodString;
            avatarColor: z.ZodEnum<typeof import("../enum.js").UserAvatarColor>;
            profileChangedAt: z.ZodString;
            role: z.ZodEnum<typeof PersonUserRole>;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>>;
}, z.z.core.$strip>, false>;
export declare class AssetFaceResponseDto extends AssetFaceResponseDto_base {
}
declare const AssetFaceUpdateDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    data: z.ZodArray<z.ZodObject<{
        personId: z.ZodUUID;
        assetId: z.ZodUUID;
        userId: z.ZodOptional<z.ZodUUID>;
    }, z.z.core.$strip>>;
}, z.z.core.$strip>, false>;
export declare class AssetFaceUpdateDto extends AssetFaceUpdateDto_base {
}
declare const FaceDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    id: z.ZodUUID;
}, z.z.core.$strip>, false>;
export declare class FaceDto extends FaceDto_base {
}
declare const AssetFaceCreateDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    personId: z.ZodUUID;
    assetId: z.ZodUUID;
    userId: z.ZodOptional<z.ZodUUID>;
    imageWidth: z.ZodInt;
    imageHeight: z.ZodInt;
    x: z.ZodInt;
    y: z.ZodInt;
    width: z.ZodInt;
    height: z.ZodInt;
}, z.z.core.$strip>, false>;
export declare class AssetFaceCreateDto extends AssetFaceCreateDto_base {
}
declare const AssetFaceDeleteDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    force: z.ZodBoolean;
}, z.z.core.$strip>, false>;
export declare class AssetFaceDeleteDto extends AssetFaceDeleteDto_base {
}
declare const PersonStatisticsResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    assets: z.ZodInt;
}, z.z.core.$strip>, false>;
export declare class PersonStatisticsResponseDto extends PersonStatisticsResponseDto_base {
}
declare const PersonUsersResponseDto_base: import("nestjs-zod").ZodDto<z.ZodArray<z.ZodObject<{
    personId: z.ZodUUID;
    sharedById: z.ZodUUID;
    sharedWithId: z.ZodUUID;
    sharedBy: z.ZodObject<{
        id: z.ZodUUID;
        name: z.ZodString;
        email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
        profileImagePath: z.ZodString;
        avatarColor: z.ZodEnum<typeof import("../enum.js").UserAvatarColor>;
        profileChangedAt: z.ZodString;
    }, z.z.core.$strip>;
    sharedWith: z.ZodObject<{
        id: z.ZodUUID;
        name: z.ZodString;
        email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
        profileImagePath: z.ZodString;
        avatarColor: z.ZodEnum<typeof import("../enum.js").UserAvatarColor>;
        profileChangedAt: z.ZodString;
    }, z.z.core.$strip>;
    role: z.ZodEnum<typeof PersonUserRole>;
}, z.z.core.$strip>>, false>;
export declare class PersonUsersResponseDto extends PersonUsersResponseDto_base {
}
declare const PersonUsersSearchDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    personId: z.ZodOptional<z.ZodUUID>;
    direction: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").SharingDirection>>;
    sharedById: z.ZodOptional<z.ZodUUID>;
    sharedWithId: z.ZodOptional<z.ZodUUID>;
    role: z.ZodOptional<z.ZodEnum<typeof PersonUserRole>>;
}, z.z.core.$strip>, false>;
export declare class PersonUsersSearchDto extends PersonUsersSearchDto_base {
}
declare const PeopleUsersUpsertDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    personIds: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
    type: z.ZodOptional<z.ZodEnum<typeof PeopleUsersUpsertType>>;
    sharedWithIds: z.ZodArray<z.ZodUUID>;
    role: z.ZodEnum<typeof PersonUserRole>;
}, z.z.core.$strip>, false>;
export declare class PeopleUsersUpsertDto extends PeopleUsersUpsertDto_base {
}
declare const PersonUsersDeleteDto_base: import("nestjs-zod").ZodDto<z.ZodArray<z.ZodObject<{
    personId: z.ZodUUID;
    sharedWithId: z.ZodUUID;
    sharedById: z.ZodOptional<z.ZodUUID>;
}, z.z.core.$strip>>, false>;
export declare class PersonUsersDeleteDto extends PersonUsersDeleteDto_base {
}
declare const PeopleResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    total: z.ZodInt;
    hidden: z.ZodInt;
    people: z.ZodArray<z.ZodObject<{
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
            role: z.ZodEnum<typeof PersonUserRole>;
        }, z.z.core.$strip>>;
        sharedBy: z.ZodArray<z.ZodObject<{
            id: z.ZodUUID;
            name: z.ZodString;
            email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
            profileImagePath: z.ZodString;
            avatarColor: z.ZodEnum<typeof import("../enum.js").UserAvatarColor>;
            profileChangedAt: z.ZodString;
            role: z.ZodEnum<typeof PersonUserRole>;
        }, z.z.core.$strip>>;
        sharedWith: z.ZodArray<z.ZodObject<{
            id: z.ZodUUID;
            name: z.ZodString;
            email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
            profileImagePath: z.ZodString;
            avatarColor: z.ZodEnum<typeof import("../enum.js").UserAvatarColor>;
            profileChangedAt: z.ZodString;
            role: z.ZodEnum<typeof PersonUserRole>;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>>;
    hasNextPage: z.ZodOptional<z.ZodBoolean>;
}, z.z.core.$strip>, false>;
export declare class PeopleResponseDto extends PeopleResponseDto_base {
}
type OptionalKeys = 'otherPeople' | 'sharedBy' | 'sharedWith';
export declare function mapPerson(person: MaybeDehydrated<Omit<Person, OptionalKeys> & Partial<Pick<Person, OptionalKeys>>>): PersonResponseDto;
type PersonUserShare = {
    personId: string;
    sharedById: string;
    sharedWithId: string;
    role: PersonUserRole;
    sharedBy: MaybeDehydrated<User>;
    sharedWith: MaybeDehydrated<User>;
};
export declare const mapPersonUsers: (shares: PersonUserShare[]) => PersonUsersResponseDto;
export declare function mapFaces(face: AssetFace, edits?: AssetEditActionItem[], assetDimensions?: ImageDimensions): AssetFaceResponseDto;
export {};
