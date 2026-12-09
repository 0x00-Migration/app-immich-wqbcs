import z from 'zod';
import { User, UserAdmin } from "../database.js";
import { UserAvatarColor } from "../enum.js";
import type { MaybeDehydrated } from "../types.js";
export declare const UserUpdateMeSchema: z.ZodObject<{
    email: z.ZodOptional<z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>>;
    password: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodString>;
    avatarColor: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof UserAvatarColor>>>;
}, z.z.core.$strip>;
declare const UserUpdateMeDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    email: z.ZodOptional<z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>>;
    password: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodString>;
    avatarColor: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof UserAvatarColor>>>;
}, z.z.core.$strip>, false>;
export declare class UserUpdateMeDto extends UserUpdateMeDto_base {
}
export declare const UserResponseSchema: z.ZodObject<{
    id: z.ZodUUID;
    name: z.ZodString;
    email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
    profileImagePath: z.ZodString;
    avatarColor: z.ZodEnum<typeof UserAvatarColor>;
    profileChangedAt: z.ZodString;
}, z.z.core.$strip>;
declare const UserResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    id: z.ZodUUID;
    name: z.ZodString;
    email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
    profileImagePath: z.ZodString;
    avatarColor: z.ZodEnum<typeof UserAvatarColor>;
    profileChangedAt: z.ZodString;
}, z.z.core.$strip>, false>;
export declare class UserResponseDto extends UserResponseDto_base {
}
export declare const UserLicenseSchema: z.ZodObject<{
    licenseKey: z.ZodString;
    activationKey: z.ZodString;
    activatedAt: z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>;
}, z.z.core.$strip>;
export declare const mapUser: (entity: MaybeDehydrated<User | UserAdmin>) => UserResponseDto;
declare const UserAdminSearchDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    withDeleted: z.ZodOptional<z.ZodCodec<z.ZodString, z.ZodBoolean>>;
    id: z.ZodOptional<z.ZodUUID>;
}, z.z.core.$strip>, false>;
export declare class UserAdminSearchDto extends UserAdminSearchDto_base {
}
export declare const UserAdminCreateSchema: z.ZodObject<{
    email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
    password: z.ZodString;
    name: z.ZodString;
    avatarColor: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof UserAvatarColor>>>;
    pinCode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    storageLabel: z.ZodOptional<z.ZodNullable<z.ZodPipe<z.ZodString, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>>>>;
    quotaSizeInBytes: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    shouldChangePassword: z.ZodOptional<z.ZodBoolean>;
    notify: z.ZodOptional<z.ZodBoolean>;
    isAdmin: z.ZodOptional<z.ZodBoolean>;
}, z.z.core.$strip>;
declare const UserAdminCreateDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
    password: z.ZodString;
    name: z.ZodString;
    avatarColor: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof UserAvatarColor>>>;
    pinCode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    storageLabel: z.ZodOptional<z.ZodNullable<z.ZodPipe<z.ZodString, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>>>>;
    quotaSizeInBytes: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    shouldChangePassword: z.ZodOptional<z.ZodBoolean>;
    notify: z.ZodOptional<z.ZodBoolean>;
    isAdmin: z.ZodOptional<z.ZodBoolean>;
}, z.z.core.$strip>, false>;
export declare class UserAdminCreateDto extends UserAdminCreateDto_base {
}
declare const UserAdminUpdateDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    email: z.ZodOptional<z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>>;
    password: z.ZodOptional<z.ZodString>;
    pinCode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodOptional<z.ZodString>;
    avatarColor: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof UserAvatarColor>>>;
    storageLabel: z.ZodOptional<z.ZodNullable<z.ZodPipe<z.ZodString, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>>>>;
    shouldChangePassword: z.ZodOptional<z.ZodBoolean>;
    quotaSizeInBytes: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    isAdmin: z.ZodOptional<z.ZodBoolean>;
}, z.z.core.$strip>, false>;
export declare class UserAdminUpdateDto extends UserAdminUpdateDto_base {
}
declare const UserAdminDeleteDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    force: z.ZodOptional<z.ZodBoolean>;
}, z.z.core.$strip>, false>;
export declare class UserAdminDeleteDto extends UserAdminDeleteDto_base {
}
declare const UserAdminResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    id: z.ZodUUID;
    name: z.ZodString;
    email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
    profileImagePath: z.ZodString;
    avatarColor: z.ZodEnum<typeof UserAvatarColor>;
    profileChangedAt: z.ZodString;
    clusterGroupId: z.ZodUUID;
    storageLabel: z.ZodNullable<z.ZodString>;
    shouldChangePassword: z.ZodBoolean;
    isAdmin: z.ZodBoolean;
    createdAt: z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>;
    deletedAt: z.ZodNullable<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    updatedAt: z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>;
    oauthId: z.ZodString;
    quotaSizeInBytes: z.ZodNullable<z.ZodInt>;
    quotaUsageInBytes: z.ZodNullable<z.ZodInt>;
    status: z.ZodEnum<typeof import("../enum.js").UserStatus>;
    license: z.ZodNullable<z.ZodObject<{
        licenseKey: z.ZodString;
        activationKey: z.ZodString;
        activatedAt: z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>;
    }, z.z.core.$strip>>;
}, z.z.core.$strip>, false>;
export declare class UserAdminResponseDto extends UserAdminResponseDto_base {
}
export declare function mapUserAdmin(entity: UserAdmin): UserAdminResponseDto;
export {};
