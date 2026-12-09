import * as openapi from "@nestjs/swagger";
import { createZodDto } from 'nestjs-zod';
import z from 'zod';
import { AssetResponseSchema, mapAsset } from "./asset-response.dto.js";
const StackSearchSchema = z
    .object({
    primaryAssetId: z.uuidv4().optional().describe('Filter by primary asset ID'),
})
    .meta({ id: 'StackSearchDto' });
const StackCreateSchema = z
    .object({
    assetIds: z.array(z.uuidv4()).min(2).describe('Asset IDs (first becomes primary, min 2)'),
})
    .meta({ id: 'StackCreateDto' });
const StackUpdateSchema = z
    .object({
    primaryAssetId: z.uuidv4().optional().describe('Primary asset ID'),
})
    .meta({ id: 'StackUpdateDto' });
const StackResponseSchema = z
    .object({
    id: z.uuidv4().describe('Stack ID'),
    primaryAssetId: z.uuidv4().describe('Primary asset ID'),
    assets: z.array(AssetResponseSchema),
})
    .describe('Stack response')
    .meta({ id: 'StackResponseDto' });
export class StackSearchDto extends createZodDto(StackSearchSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class StackCreateDto extends createZodDto(StackCreateSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class StackUpdateDto extends createZodDto(StackUpdateSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class StackResponseDto extends createZodDto(StackResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export const mapStack = (stack, { auth }) => {
    const primary = stack.assets.filter((asset) => asset.id === stack.primaryAssetId);
    const others = stack.assets.filter((asset) => asset.id !== stack.primaryAssetId);
    return {
        id: stack.id,
        primaryAssetId: stack.primaryAssetId,
        assets: [...primary, ...others].map((asset) => mapAsset(asset, { auth })),
    };
};
//# sourceMappingURL=stack.dto.js.map