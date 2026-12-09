import * as openapi from "@nestjs/swagger";
import { createZodDto } from 'nestjs-zod';
import z from 'zod';
import { ImmichHeader } from "../enum.js";
const HlsSessionParamSchema = z.object({
    id: z.uuidv4(),
    sessionId: z.uuidv4(),
});
export class HlsSessionParamDto extends createZodDto(HlsSessionParamSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
const HlsVariantParamSchema = z.object({
    id: z.uuidv4(),
    sessionId: z.uuidv4(),
    variantIndex: z.coerce.number().int().min(0),
});
export class HlsVariantParamDto extends createZodDto(HlsVariantParamSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
const HlsSegmentParamSchema = z.object({
    id: z.uuidv4(),
    sessionId: z.uuidv4(),
    variantIndex: z.coerce.number().int().min(0),
    filename: z.string().regex(/^(init\.mp4|seg_\d+\.m4s)$/, { error: 'Invalid HLS segment filename' }),
});
export class HlsSegmentParamDto extends createZodDto(HlsSegmentParamSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
const HlsSegmentHeaderSchema = z.object({
    [ImmichHeader.HlsInitSegment]: z.coerce.number().int().min(0).optional(),
});
export class HlsSegmentHeaderDto extends createZodDto(HlsSegmentHeaderSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
const HlsPlaylistHeaderSchema = z.object({
    [ImmichHeader.HlsPosition]: z.coerce.number().min(0).optional(),
});
export class HlsPlaylistHeaderDto extends createZodDto(HlsPlaylistHeaderSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
//# sourceMappingURL=streaming.dto.js.map