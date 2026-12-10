import * as openapi from "@nestjs/swagger";
import { createZodDto } from 'nestjs-zod';
import z from 'zod';
import { UserResponseSchema } from "./user.dto.js";
import { PartnerDirectionSchema } from "../enum.js";
const PartnerCreateSchema = z
    .object({
    sharedWithId: z.uuidv4().describe('User ID to share with'),
})
    .meta({ id: 'PartnerCreateDto' });
const PartnerUpdateSchema = z
    .object({
    inTimeline: z.boolean().describe('Show partner assets in timeline'),
})
    .meta({ id: 'PartnerUpdateDto' });
const PartnerSearchSchema = z
    .object({
    direction: PartnerDirectionSchema,
})
    .meta({ id: 'PartnerSearchDto' });
const PartnerResponseSchema = UserResponseSchema.extend({
    inTimeline: z.boolean().optional().describe('Show in timeline'),
})
    .describe('Partner response')
    .meta({ id: 'PartnerResponseDto' });
export class PartnerCreateDto extends createZodDto(PartnerCreateSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class PartnerUpdateDto extends createZodDto(PartnerUpdateSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class PartnerSearchDto extends createZodDto(PartnerSearchSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class PartnerResponseDto extends createZodDto(PartnerResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
//# sourceMappingURL=partner.dto.js.map