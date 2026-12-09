import * as openapi from "@nestjs/swagger";
import { createZodDto } from 'nestjs-zod';
import z from 'zod';
export var AssetIdErrorReason;
(function (AssetIdErrorReason) {
    AssetIdErrorReason["DUPLICATE"] = "duplicate";
    AssetIdErrorReason["NO_PERMISSION"] = "no_permission";
    AssetIdErrorReason["NOT_FOUND"] = "not_found";
})(AssetIdErrorReason || (AssetIdErrorReason = {}));
const AssetIdErrorReasonSchema = z
    .enum(AssetIdErrorReason)
    .describe('Error reason if failed')
    .meta({ id: 'AssetIdErrorReason' });
const AssetIdsResponseSchema = z
    .object({
    assetId: z.uuidv4().describe('Asset ID'),
    success: z.boolean().describe('Whether operation succeeded'),
    error: AssetIdErrorReasonSchema.optional(),
})
    .meta({ id: 'AssetIdsResponseDto' });
export var BulkIdErrorReason;
(function (BulkIdErrorReason) {
    BulkIdErrorReason["DUPLICATE"] = "duplicate";
    BulkIdErrorReason["NO_PERMISSION"] = "no_permission";
    BulkIdErrorReason["NOT_FOUND"] = "not_found";
    BulkIdErrorReason["UNKNOWN"] = "unknown";
    BulkIdErrorReason["VALIDATION"] = "validation";
})(BulkIdErrorReason || (BulkIdErrorReason = {}));
export const BulkIdErrorReasonSchema = z
    .enum(BulkIdErrorReason)
    .describe('Error reason')
    .meta({ id: 'BulkIdErrorReason' });
export const BulkIdsSchema = z
    .object({
    ids: z.array(z.uuidv4()).describe('IDs to process'),
})
    .meta({ id: 'BulkIdsDto' });
const BulkIdResponseSchema = z
    .object({
    id: z.uuidv4().describe('ID'),
    success: z.boolean().describe('Whether operation succeeded'),
    error: BulkIdErrorReasonSchema.optional(),
    errorMessage: z.string().optional(),
})
    .meta({ id: 'BulkIdResponseDto' });
export class AssetIdsResponseDto extends createZodDto(AssetIdsResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class BulkIdsDto extends createZodDto(BulkIdsSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class BulkIdResponseDto extends createZodDto(BulkIdResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
//# sourceMappingURL=asset-ids.response.dto.js.map