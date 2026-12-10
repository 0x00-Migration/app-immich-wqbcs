import * as openapi from "@nestjs/swagger";
import { createZodDto } from 'nestjs-zod';
import z from 'zod';
import { HistoryBuilder } from "../decorators.js";
import { JobNameSchema, QueueCommandSchema, QueueJobStatusSchema, QueueNameSchema } from "../enum.js";
import { queryParamArray } from "../validation.js";
const QueueNameParamSchema = z
    .object({
    name: QueueNameSchema,
})
    .meta({ id: 'QueueNameParamDto' });
const QueueCommandSchemaDto = z
    .object({
    command: QueueCommandSchema,
    force: z.boolean().optional().describe('Force the command execution (if applicable)'),
})
    .meta({ id: 'QueueCommandDto' });
const QueueUpdateSchema = z
    .object({
    isPaused: z.boolean().optional().describe('Whether to pause the queue'),
})
    .meta({ id: 'QueueUpdateDto' });
const QueueDeleteSchema = z
    .object({
    failed: z
        .boolean()
        .optional()
        .describe('If true, will also remove failed jobs from the queue.')
        .meta(new HistoryBuilder().added('v2.4.0').alpha('v2.4.0').getExtensions()),
})
    .meta({ id: 'QueueDeleteDto' });
const QueueJobSearchSchema = z
    .object({
    status: queryParamArray(QueueJobStatusSchema).optional().describe('Filter jobs by status'),
})
    .meta({ id: 'QueueJobSearchDto' });
const QueueJobResponseSchema = z
    .object({
    id: z.string().optional().describe('Job ID'),
    name: JobNameSchema,
    data: z.record(z.string(), z.unknown()).describe('Job data payload'),
    timestamp: z.int().describe('Job creation timestamp'),
})
    .meta({ id: 'QueueJobResponseDto' });
export const QueueStatisticsSchema = z
    .object({
    active: z.int().describe('Number of active jobs'),
    completed: z.int().describe('Number of completed jobs'),
    failed: z.int().describe('Number of failed jobs'),
    delayed: z.int().describe('Number of delayed jobs'),
    waiting: z.int().describe('Number of waiting jobs'),
    paused: z
        .int()
        .describe('Number of paused jobs')
        .meta(new HistoryBuilder()
        .added('v2.0.0')
        .updated('v4.0.0', 'A paused queue will now also shows its job as `waiting`')
        .deprecated('v4.0.0')
        .getExtensions()),
})
    .meta({ id: 'QueueStatisticsDto' });
const QueueResponseSchema = z
    .object({
    name: QueueNameSchema,
    isPaused: z.boolean().describe('Whether the queue is paused'),
    statistics: QueueStatisticsSchema,
})
    .meta({ id: 'QueueResponseDto' });
export class QueueNameParamDto extends createZodDto(QueueNameParamSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class QueueCommandDto extends createZodDto(QueueCommandSchemaDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class QueueUpdateDto extends createZodDto(QueueUpdateSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class QueueDeleteDto extends createZodDto(QueueDeleteSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class QueueJobSearchDto extends createZodDto(QueueJobSearchSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class QueueJobResponseDto extends createZodDto(QueueJobResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class QueueStatisticsDto extends createZodDto(QueueStatisticsSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class QueueResponseDto extends createZodDto(QueueResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
//# sourceMappingURL=queue.dto.js.map