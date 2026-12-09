import * as openapi from "@nestjs/swagger";
import { createZodDto } from 'nestjs-zod';
import z from 'zod';
import { HistoryBuilder } from "../decorators.js";
import { BulkIdsSchema } from "./asset-ids.response.dto.js";
import { UserResponseSchema, mapUser } from "./user.dto.js";
import { SharingDirectionSchema, SourceTypeSchema } from "../enum.js";
import { asDateString, asDateTimeString } from "../utils/date.js";
import { hasSomeDefined } from "../utils/misc.js";
import { transformFaceBoundingBox } from "../utils/transform.js";
import { hexColor, stringToBool, uniqueIds } from "../validation.js";
const PersonCreateSchema = z
    .object({
    name: z.string().optional().describe('Person name'),
    birthDate: z
        .string()
        .meta({ format: 'date' })
        .nullable()
        .optional()
        .refine((val) => !val || new Date(val) <= new Date(), { error: 'Birth date cannot be in the future' })
        .describe('Person date of birth'),
    isHidden: z.boolean().optional().describe('Person visibility (hidden)'),
    isFavorite: z.boolean().optional().describe('Mark as favorite'),
    color: hexColor.nullable().optional().describe('Person color (hex)'),
})
    .meta({ id: 'PersonCreateDto' });
const PersonUpdateBaseSchema = PersonCreateSchema.extend({
    featureFaceAssetId: z.uuidv4().optional().describe('Asset ID used for feature face thumbnail'),
});
const PersonUpdateSchema = PersonUpdateBaseSchema.extend({
    userId: z.uuid().optional().describe('Restrict the update to the person record of this User ID'),
})
    .refine((dto) => Object.entries(dto).some(([key, value]) => key !== 'userId' && value !== undefined), {
    message: `At least one of the following fields is required: ${Object.keys(PersonUpdateBaseSchema.shape).join(', ')}`,
})
    .meta({ id: 'PersonUpdateDto' });
const PeopleUpdateItemSchema = PersonUpdateSchema.extend({
    id: z.uuidv4().describe('Person ID'),
}).meta({ id: 'PeopleUpdateItem' });
const PeopleUpdateSchema = z
    .object({
    people: z.array(PeopleUpdateItemSchema).describe('People to update'),
})
    .meta({ id: 'PeopleUpdateDto' });
const MergePersonSchema = z
    .object({
    ids: z.array(z.uuidv4()).describe('Person IDs to merge'),
})
    .meta({ id: 'MergePersonDto' });
const PersonSearchSchema = z
    .object({
    withHidden: stringToBool.optional().describe('Include hidden people'),
    closestPersonId: z.uuidv4().optional().describe('Closest person ID for similarity search'),
    closestAssetId: z.uuidv4().optional().describe('Closest asset ID for similarity search'),
    page: z.coerce.number().int().min(1).default(1).describe('Page number for pagination'),
    size: z.coerce.number().int().min(1).max(1000).default(500).describe('Number of items per page'),
    sharedById: z.uuid().optional().describe('Only include people to which the user gave access'),
    sharedWithId: z.uuid().optional().describe('Only include people to which the user was given access'),
    isFavorite: stringToBool.optional().describe('Filter by favorite status'),
    isHidden: stringToBool.optional().describe('Filter by hidden status'),
    name: z.string().optional().describe('Filter by person name'),
})
    .meta({ id: 'PersonSearchDto' });
export var PersonUserRole;
(function (PersonUserRole) {
    PersonUserRole["Read"] = "read";
    PersonUserRole["Write"] = "write";
    PersonUserRole["Admin"] = "admin";
})(PersonUserRole || (PersonUserRole = {}));
const PersonUserRoleSchema = z
    .enum(PersonUserRole)
    .describe('Levels of access for managing people resources on behalf of another user.')
    .meta({ id: 'PersonUserRole' });
export var PeopleUsersUpsertType;
(function (PeopleUsersUpsertType) {
    PeopleUsersUpsertType["Everyone"] = "everyone";
})(PeopleUsersUpsertType || (PeopleUsersUpsertType = {}));
const PeopleUsersUpsertTypeSchema = z
    .enum(PeopleUsersUpsertType)
    .describe('Which people to update when personIds is omitted')
    .meta({ id: 'PeopleUsersUpsertType' });
const PersonOtherResponseSchema = z
    .object({
    sharedById: z.uuid(),
    name: z.string(),
    birthDate: z.string().nullable(),
    role: PersonUserRoleSchema,
})
    .meta({ id: 'PersonOtherResponseDto' });
const PeopleUserResponseSchema = UserResponseSchema.extend({
    role: PersonUserRoleSchema.describe('Access role'),
}).meta({ id: 'PeopleUserResponseDto' });
export const PersonResponseSchema = z
    .object({
    id: z.uuidv4().describe('Person ID'),
    name: z.string().describe('Person name'),
    birthDate: z.string().meta({ format: 'date' }).describe('Person date of birth').nullable(),
    thumbnailPath: z.string().describe('Thumbnail path'),
    isHidden: z.boolean().describe('Is hidden'),
    updatedAt: z
        .string()
        .meta({ format: 'date-time' })
        .optional()
        .describe('Last update date')
        .meta(new HistoryBuilder().added('v1.107.0').stable('v2').getExtensions()),
    isFavorite: z
        .boolean()
        .optional()
        .describe('Is favorite')
        .meta(new HistoryBuilder().added('v1.126.0').stable('v2').getExtensions()),
    color: z
        .string()
        .optional()
        .describe('Person color (hex)')
        .meta(new HistoryBuilder().added('v1.126.0').stable('v2').getExtensions()),
    otherPeople: z.array(PersonOtherResponseSchema),
    sharedBy: z.array(PeopleUserResponseSchema).describe('Users that gave the current user access to this person'),
    sharedWith: z.array(PeopleUserResponseSchema).describe('Users the current user gave access to this person'),
})
    .meta({ id: 'PersonResponseDto' });
const PersonDeleteSchema = z
    .object({ userId: z.string().optional() })
    .default({})
    .meta({ id: 'PersonDeleteDto', ...new HistoryBuilder().added('v3.3').stable('v3.3').getExtensions() });
const PeopleDeleteSchema = BulkIdsSchema.extend({ userId: z.string().optional() }).meta({
    id: 'PeopleDeleteDto',
    ...new HistoryBuilder().added('v3.3').getExtensions(),
});
export class PersonCreateDto extends createZodDto(PersonCreateSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class PersonUpdateDto extends createZodDto(PersonUpdateSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class PersonDeleteDto extends createZodDto(PersonDeleteSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class PeopleDeleteDto extends createZodDto(PeopleDeleteSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class PeopleUpdateDto extends createZodDto(PeopleUpdateSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class MergePersonDto extends createZodDto(MergePersonSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class PersonSearchDto extends createZodDto(PersonSearchSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class PersonResponseDto extends createZodDto(PersonResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class PeopleUserResponseDto extends createZodDto(PeopleUserResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
const AssetFaceResponseSchema = z
    .object({
    id: z.uuidv4().describe('Face ID'),
    imageHeight: z.int().min(0).describe('Image height in pixels'),
    imageWidth: z.int().min(0).describe('Image width in pixels'),
    boundingBoxX1: z.int().describe('Bounding box X1 coordinate'),
    boundingBoxX2: z.int().describe('Bounding box X2 coordinate'),
    boundingBoxY1: z.int().describe('Bounding box Y1 coordinate'),
    boundingBoxY2: z.int().describe('Bounding box Y2 coordinate'),
    sourceType: SourceTypeSchema.optional(),
    person: PersonResponseSchema.nullable(),
})
    .describe('Asset face with person')
    .meta({ id: 'AssetFaceResponseDto' });
export class AssetFaceResponseDto extends createZodDto(AssetFaceResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
const AssetFaceUpdateItemSchema = z
    .object({
    personId: z.uuidv4().describe('Person ID'),
    assetId: z.uuidv4().describe('Asset ID'),
    userId: z.uuidv4().optional().describe('User ID'),
})
    .meta({ id: 'AssetFaceUpdateItem' });
const AssetFaceUpdateSchema = z
    .object({
    data: z.array(AssetFaceUpdateItemSchema).describe('Face update items'),
})
    .meta({ id: 'AssetFaceUpdateDto' });
const FaceSchema = z
    .object({
    id: z.uuidv4().describe('Face ID'),
})
    .meta({ id: 'FaceDto' });
const AssetFaceCreateSchema = AssetFaceUpdateItemSchema.extend({
    imageWidth: z.int().describe('Image width in pixels'),
    imageHeight: z.int().describe('Image height in pixels'),
    x: z.int().describe('Face bounding box X coordinate'),
    y: z.int().describe('Face bounding box Y coordinate'),
    width: z.int().describe('Face bounding box width'),
    height: z.int().describe('Face bounding box height'),
}).meta({ id: 'AssetFaceCreateDto' });
const AssetFaceDeleteSchema = z
    .object({
    force: z.boolean().describe('Force delete even if person has other faces'),
})
    .meta({ id: 'AssetFaceDeleteDto' });
const PersonStatisticsResponseSchema = z
    .object({
    assets: z.int().describe('Number of assets'),
})
    .meta({ id: 'PersonStatisticsResponseDto' });
const PersonUsersResponseSchema = z
    .array(z.object({
    personId: z.uuid().describe('Person ID'),
    sharedById: z.uuid().describe('User ID of the user that gave access to this person'),
    sharedWithId: z.uuid().describe('User ID of the user that was given access to this person'),
    sharedBy: UserResponseSchema.describe('The user that gave access to this person'),
    sharedWith: UserResponseSchema.describe('The user that was given access to this person'),
    role: PersonUserRoleSchema.describe('Access role'),
}))
    .meta({ id: 'PersonUsersResponseDto' });
const PersonUsersSearchSchema = z
    .object({
    personId: z.uuid().optional().describe('Person ID'),
    direction: SharingDirectionSchema.optional(),
    sharedById: z.uuid().optional().describe('User ID of the user that gave access'),
    sharedWithId: z.uuid().optional().describe('User ID of the user that was given access'),
    role: PersonUserRoleSchema.optional().describe('Role of user'),
})
    .meta({ id: 'PersonUsersSearchDto' });
const PeopleUsersUpsertSchema = z
    .object({
    personIds: uniqueIds.optional().describe('Person IDs, required when type is omitted'),
    type: PeopleUsersUpsertTypeSchema.optional(),
    sharedWithIds: uniqueIds.describe('User IDs that should be given access to the person'),
    role: PersonUserRoleSchema.describe('Role that should be applied'),
})
    .refine((data) => hasSomeDefined([data.personIds, data.type]), {
    error: 'Either personIds or type must be provided',
    path: ['personIds'],
})
    .meta({ id: 'PeopleUsersUpsertDto' });
const PersonUsersDeleteSchema = z
    .array(z.object({
    personId: z.uuid().describe('Person ID'),
    sharedWithId: z.uuid().describe('User ID of the user that was given access to the person'),
    sharedById: z.uuid().optional().describe('User ID of the user that gave access to the person'),
}))
    .meta({ id: 'PersonUsersDeleteDto' });
export class AssetFaceUpdateDto extends createZodDto(AssetFaceUpdateSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class FaceDto extends createZodDto(FaceSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class AssetFaceCreateDto extends createZodDto(AssetFaceCreateSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class AssetFaceDeleteDto extends createZodDto(AssetFaceDeleteSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class PersonStatisticsResponseDto extends createZodDto(PersonStatisticsResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class PersonUsersResponseDto extends createZodDto(PersonUsersResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class PersonUsersSearchDto extends createZodDto(PersonUsersSearchSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class PeopleUsersUpsertDto extends createZodDto(PeopleUsersUpsertSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class PersonUsersDeleteDto extends createZodDto(PersonUsersDeleteSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
const PeopleResponseSchema = z
    .object({
    total: z.int().min(0).describe('Total number of people'),
    hidden: z.int().min(0).describe('Number of hidden people'),
    people: z.array(PersonResponseSchema),
    hasNextPage: z
        .boolean()
        .optional()
        .describe('Whether there are more pages')
        .meta(new HistoryBuilder().added('v1.110.0').stable('v2').getExtensions()),
})
    .describe('People response');
export class PeopleResponseDto extends createZodDto(PeopleResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export function mapPerson(person) {
    return {
        id: person.personGroupId,
        name: person.name,
        birthDate: asDateString(person.birthDate),
        thumbnailPath: person.thumbnailPath,
        isHidden: person.isHidden,
        isFavorite: person.isFavorite,
        color: person.color ?? undefined,
        updatedAt: asDateTimeString(person.updatedAt),
        otherPeople: person.otherPeople ?? [],
        sharedBy: (person.sharedBy ?? []).map((user) => mapPeopleUser(user)),
        sharedWith: (person.sharedWith ?? []).map((user) => mapPeopleUser(user)),
    };
}
const mapPeopleUser = (user) => ({
    ...mapUser(user),
    role: user.role,
});
export const mapPersonUsers = (shares) => shares.map((share) => ({
    personId: share.personId,
    sharedById: share.sharedById,
    sharedWithId: share.sharedWithId,
    role: share.role,
    sharedBy: mapUser(share.sharedBy),
    sharedWith: mapUser(share.sharedWith),
}));
function mapFacesWithoutPerson(face, edits, assetDimensions) {
    return {
        id: face.id,
        ...transformFaceBoundingBox({
            boundingBoxX1: face.boundingBoxX1,
            boundingBoxY1: face.boundingBoxY1,
            boundingBoxX2: face.boundingBoxX2,
            boundingBoxY2: face.boundingBoxY2,
            imageWidth: face.imageWidth,
            imageHeight: face.imageHeight,
        }, edits ?? [], assetDimensions ?? { width: face.imageWidth, height: face.imageHeight }),
        sourceType: face.sourceType,
    };
}
export function mapFaces(face, edits, assetDimensions) {
    return {
        ...mapFacesWithoutPerson(face, edits, assetDimensions),
        person: face.person ? mapPerson(face.person) : null,
    };
}
//# sourceMappingURL=person.dto.js.map