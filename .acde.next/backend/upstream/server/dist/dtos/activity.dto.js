import * as openapi from "@nestjs/swagger";
import { createZodDto } from 'nestjs-zod';
import z from 'zod';
import { UserResponseSchema, mapUser } from "./user.dto.js";
import { isoDatetimeToDate } from "../validation.js";
export var ReactionLevel;
(function (ReactionLevel) {
    ReactionLevel["ALBUM"] = "album";
    ReactionLevel["ASSET"] = "asset";
})(ReactionLevel || (ReactionLevel = {}));
const ReactionLevelSchema = z.enum(ReactionLevel).describe('Reaction level').meta({ id: 'ReactionLevel' });
export var ReactionType;
(function (ReactionType) {
    ReactionType["COMMENT"] = "comment";
    ReactionType["LIKE"] = "like";
})(ReactionType || (ReactionType = {}));
const ReactionTypeSchema = z.enum(ReactionType).describe('Reaction type').meta({ id: 'ReactionType' });
const ActivityResponseSchema = z
    .object({
    id: z.uuidv4().describe('Activity ID'),
    createdAt: isoDatetimeToDate.describe('Creation date'),
    user: UserResponseSchema,
    assetId: z.uuidv4().nullable().describe('Asset ID (if activity is for an asset)'),
    type: ReactionTypeSchema,
    comment: z.string().nullish().describe('Comment text (for comment activities)'),
})
    .meta({ id: 'ActivityResponseDto' });
const ActivityStatisticsResponseSchema = z
    .object({
    comments: z.int().min(0).describe('Number of comments'),
    likes: z.int().min(0).describe('Number of likes'),
})
    .meta({ id: 'ActivityStatisticsResponseDto' });
const ActivitySchema = z.object({
    albumId: z.uuidv4().describe('Album ID'),
    assetId: z.uuidv4().optional().describe('Asset ID (if activity is for an asset)'),
});
const ActivitySearchSchema = ActivitySchema.extend({
    type: ReactionTypeSchema.optional(),
    level: ReactionLevelSchema.optional(),
    userId: z.uuidv4().optional().describe('Filter by user ID'),
});
const ActivityCreateSchema = ActivitySchema.extend({
    type: ReactionTypeSchema,
    assetId: z.uuidv4().optional().describe('Asset ID (if activity is for an asset)'),
    comment: z.string().optional().describe('Comment text (required if type is comment)'),
})
    .refine((data) => data.type !== ReactionType.COMMENT || (data.comment && data.comment.trim() !== ''), {
    error: 'Comment is required when type is COMMENT',
    path: ['comment'],
})
    .refine((data) => data.type === ReactionType.COMMENT || !data.comment, {
    error: 'Comment must not be provided when type is not COMMENT',
    path: ['comment'],
})
    .describe('Activity create');
export const mapActivity = (activity) => {
    return {
        id: activity.id,
        assetId: activity.assetId,
        createdAt: activity.createdAt,
        comment: activity.comment,
        type: activity.isLiked ? ReactionType.LIKE : ReactionType.COMMENT,
        user: mapUser(activity.user),
    };
};
export class ActivityResponseDto extends createZodDto(ActivityResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class ActivityCreateDto extends createZodDto(ActivityCreateSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class ActivityDto extends createZodDto(ActivitySchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class ActivitySearchDto extends createZodDto(ActivitySearchSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class ActivityStatisticsResponseDto extends createZodDto(ActivityStatisticsResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
//# sourceMappingURL=activity.dto.js.map