import * as openapi from "@nestjs/swagger";
import { createZodDto } from 'nestjs-zod';
import z from 'zod';
import { asDateTimeString } from "../utils/date.js";
import { hexColor } from "../validation.js";
const TagCreateSchema = z
    .object({
    name: z
        .string()
        .regex(/^[^/]*$/, `Tag name cannot contain slash characters ("/")`)
        .describe('Tag name'),
    parentId: z.uuidv4().nullish().describe('Parent tag ID'),
    color: hexColor.nullable().optional().describe('Tag color (hex)'),
})
    .meta({ id: 'TagCreateDto' });
export const TagUpdateSchema = z
    .object({
    name: z
        .string()
        .regex(/^[^/]*$/, `Tag name cannot contain slash characters ("/")`)
        .optional()
        .describe('Tag name'),
    color: hexColor.nullable().optional().describe('Tag color (hex)'),
})
    .meta({ id: 'TagUpdateDto' });
const TagUpsertSchema = z
    .object({
    tags: z.array(z.string()).describe('Tag names to upsert'),
})
    .meta({ id: 'TagUpsertDto' });
const TagBulkAssetsSchema = z
    .object({
    tagIds: z.array(z.uuidv4()).describe('Tag IDs'),
    assetIds: z.array(z.uuidv4()).describe('Asset IDs'),
})
    .meta({ id: 'TagBulkAssetsDto' });
const TagBulkAssetsResponseSchema = z
    .object({
    count: z.int().describe('Number of assets tagged'),
})
    .meta({ id: 'TagBulkAssetsResponseDto' });
export const TagResponseSchema = z
    .object({
    id: z.uuidv4().describe('Tag ID'),
    parentId: z.string().optional().describe('Parent tag ID'),
    name: z.string().describe('Tag name'),
    value: z.string().describe('Tag value (full path)'),
    createdAt: z.string().meta({ format: 'date-time' }).describe('Creation date'),
    updatedAt: z.string().meta({ format: 'date-time' }).describe('Last update date'),
    color: z.string().optional().describe('Tag color (hex)'),
})
    .meta({ id: 'TagResponseDto' });
export class TagCreateDto extends createZodDto(TagCreateSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class TagUpdateDto extends createZodDto(TagUpdateSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class TagUpsertDto extends createZodDto(TagUpsertSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class TagBulkAssetsDto extends createZodDto(TagBulkAssetsSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class TagBulkAssetsResponseDto extends createZodDto(TagBulkAssetsResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class TagResponseDto extends createZodDto(TagResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export function mapTag(entity) {
    return {
        id: entity.id,
        parentId: entity.parentId ?? undefined,
        name: entity.value.split('/').at(-1),
        value: entity.value,
        createdAt: asDateTimeString(entity.createdAt),
        updatedAt: asDateTimeString(entity.updatedAt),
        color: entity.color ?? undefined,
    };
}
//# sourceMappingURL=tag.dto.js.map