import * as openapi from "@nestjs/swagger";
import { createZodDto } from 'nestjs-zod';
import z from 'zod';
export var AssetMediaStatus;
(function (AssetMediaStatus) {
    AssetMediaStatus["CREATED"] = "created";
    AssetMediaStatus["DUPLICATE"] = "duplicate";
})(AssetMediaStatus || (AssetMediaStatus = {}));
const AssetMediaStatusSchema = z.enum(AssetMediaStatus).describe('Upload status').meta({ id: 'AssetMediaStatus' });
const AssetMediaResponseSchema = z
    .object({
    status: AssetMediaStatusSchema,
    id: z.uuidv4().describe('Asset media ID'),
})
    .meta({ id: 'AssetMediaResponseDto' });
export var AssetUploadAction;
(function (AssetUploadAction) {
    AssetUploadAction["ACCEPT"] = "accept";
    AssetUploadAction["REJECT"] = "reject";
})(AssetUploadAction || (AssetUploadAction = {}));
const AssetUploadActionSchema = z.enum(AssetUploadAction).describe('Upload action').meta({ id: 'AssetUploadAction' });
export var AssetRejectReason;
(function (AssetRejectReason) {
    AssetRejectReason["DUPLICATE"] = "duplicate";
    AssetRejectReason["UNSUPPORTED_FORMAT"] = "unsupported-format";
})(AssetRejectReason || (AssetRejectReason = {}));
const AssetRejectReasonSchema = z
    .enum(AssetRejectReason)
    .describe('Rejection reason if rejected')
    .meta({ id: 'AssetRejectReason' });
const AssetBulkUploadCheckResultSchema = z
    .object({
    id: z.string().describe('Client-side identifier echoed from the request to match results to inputs'),
    action: AssetUploadActionSchema,
    reason: AssetRejectReasonSchema.optional(),
    assetId: z.uuidv4().optional().describe('Existing asset ID if duplicate'),
    isTrashed: z.boolean().optional().describe('Whether existing asset is trashed'),
})
    .meta({ id: 'AssetBulkUploadCheckResult' });
const AssetBulkUploadCheckResponseSchema = z
    .object({
    results: z.array(AssetBulkUploadCheckResultSchema).describe('Upload check results'),
})
    .meta({ id: 'AssetBulkUploadCheckResponseDto' });
export class AssetMediaResponseDto extends createZodDto(AssetMediaResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class AssetBulkUploadCheckResponseDto extends createZodDto(AssetBulkUploadCheckResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
//# sourceMappingURL=asset-media-response.dto.js.map