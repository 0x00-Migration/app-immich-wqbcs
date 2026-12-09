import * as openapi from "@nestjs/swagger";
import { createZodDto } from 'nestjs-zod';
import z from 'zod';
import { IntegrityReport, IntegrityReportSchema } from "../enum.js";
const IntegrityReportSummaryResponseSchema = z
    .object({
    [IntegrityReport.ChecksumFail]: z.int().nonnegative(),
    [IntegrityReport.MissingFile]: z.int().nonnegative(),
    [IntegrityReport.UntrackedFile]: z.int().nonnegative(),
})
    .meta({ id: 'IntegrityReportSummaryResponseDto' });
const IntegrityGetReportSchema = z
    .object({
    type: IntegrityReportSchema,
    cursor: z.string().optional().describe('Cursor for pagination'),
    limit: z.coerce.number().int().positive().default(500).optional().describe('Number of items per page'),
})
    .meta({ id: 'IntegrityGetReportDto' });
const IntegrityDeleteReportSchema = z.object({ type: IntegrityReport }).meta({ id: 'IntegrityDeleteReportDto' });
const IntegrityReportResponseItemSchema = z.object({
    id: z.uuidv4().describe('Integrity report item id'),
    type: IntegrityReportSchema,
    path: z.string().describe('Integrity report item path'),
});
const IntegrityReportResponseSchema = z
    .object({
    items: z.array(IntegrityReportResponseItemSchema),
    nextCursor: z.string().optional(),
})
    .meta({ id: 'IntegrityReportResponseDto' });
const IntegrityReportParamSchema = z.object({ type: IntegrityReportSchema }).meta({ id: 'IntegrityReportDto' });
export class IntegrityReportSummaryResponseDto extends createZodDto(IntegrityReportSummaryResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class IntegrityGetReportDto extends createZodDto(IntegrityGetReportSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class IntegrityDeleteReportDto extends createZodDto(IntegrityDeleteReportSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class IntegrityReportResponseDto extends createZodDto(IntegrityReportResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class IntegrityReportTypeParamDto extends createZodDto(IntegrityReportParamSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
//# sourceMappingURL=integrity.dto.js.map