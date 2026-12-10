import * as openapi from "@nestjs/swagger";
import { createZodDto } from 'nestjs-zod';
import z from 'zod';
import { HistoryBuilder } from "../decorators.js";
import { AssetMetadataUpsertItemSchema } from "./asset.dto.js";
import { ApiCustomExtension, AssetVisibilitySchema } from "../enum.js";
import { JsonParsed, isoDatetimeToDate, stringToBool } from "../validation.js";
export var AssetMediaSize;
(function (AssetMediaSize) {
    AssetMediaSize["Original"] = "original";
    AssetMediaSize["FULLSIZE"] = "fullsize";
    AssetMediaSize["PREVIEW"] = "preview";
    AssetMediaSize["THUMBNAIL"] = "thumbnail";
})(AssetMediaSize || (AssetMediaSize = {}));
const AssetMediaSizeSchema = z.enum(AssetMediaSize).describe('Asset media size').meta({ id: 'AssetMediaSize' });
const AssetMediaOptionsSchema = z
    .object({
    size: AssetMediaSizeSchema.optional().meta(new HistoryBuilder()
        .updated('v3', "Specifying 'original' is deprecated. Use the original endpoint directly instead")
        .getExtensions()),
    edited: stringToBool.default(false).optional().describe('Return edited asset if available'),
})
    .meta({ id: 'AssetMediaOptionsDto' });
export var UploadFieldName;
(function (UploadFieldName) {
    UploadFieldName["ASSET_DATA"] = "assetData";
    UploadFieldName["SIDECAR_DATA"] = "sidecarData";
    UploadFieldName["PROFILE_DATA"] = "file";
})(UploadFieldName || (UploadFieldName = {}));
const AssetMediaBaseSchema = z.object({
    fileCreatedAt: isoDatetimeToDate.describe('File creation date'),
    fileModifiedAt: isoDatetimeToDate.describe('File modification date'),
    duration: z.coerce.number().int().min(0).optional().describe('Duration in milliseconds (for videos)'),
    filename: z.string().optional().describe('Filename'),
    [UploadFieldName.ASSET_DATA]: z
        .any()
        .optional()
        .describe('Asset file data')
        .meta({ type: 'string', format: 'binary', [ApiCustomExtension.Required]: true }),
});
const AssetMediaCreateSchema = AssetMediaBaseSchema.extend({
    isFavorite: stringToBool.optional().describe('Mark as favorite'),
    visibility: AssetVisibilitySchema.optional(),
    livePhotoVideoId: z.uuidv4().optional().describe('Live photo video ID'),
    metadata: JsonParsed.pipe(z.array(AssetMetadataUpsertItemSchema)).optional().describe('Asset metadata items'),
    [UploadFieldName.SIDECAR_DATA]: z
        .any()
        .optional()
        .describe('Sidecar file data')
        .meta({ type: 'string', format: 'binary' }),
}).meta({ id: 'AssetMediaCreateDto' });
const AssetBulkUploadCheckItemSchema = z
    .object({
    id: z.string().describe('Client-side identifier echoed in the response to match results to inputs (e.g. filename)'),
    checksum: z.string().describe('Base64 or hex encoded SHA1 hash'),
})
    .meta({ id: 'AssetBulkUploadCheckItem' });
const AssetBulkUploadCheckSchema = z
    .object({
    assets: z.array(AssetBulkUploadCheckItemSchema).describe('Assets to check'),
})
    .meta({ id: 'AssetBulkUploadCheckDto' });
export class AssetMediaOptionsDto extends createZodDto(AssetMediaOptionsSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class AssetMediaCreateDto extends createZodDto(AssetMediaCreateSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class AssetBulkUploadCheckDto extends createZodDto(AssetBulkUploadCheckSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
//# sourceMappingURL=asset-media.dto.js.map