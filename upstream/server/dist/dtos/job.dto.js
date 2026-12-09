import * as openapi from "@nestjs/swagger";
import { createZodDto } from 'nestjs-zod';
import z from 'zod';
import { ManualJobNameSchema } from "../enum.js";
const JobCreateSchema = z
    .object({
    name: ManualJobNameSchema,
})
    .meta({ id: 'JobCreateDto' });
export class JobCreateDto extends createZodDto(JobCreateSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
//# sourceMappingURL=job.dto.js.map