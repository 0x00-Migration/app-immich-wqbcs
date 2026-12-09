import * as openapi from "@nestjs/swagger";
import { createZodDto } from 'nestjs-zod';
import z from 'zod';
const TrashResponseSchema = z
    .object({
    count: z.int().describe('Number of items in trash'),
})
    .meta({ id: 'TrashResponseDto' });
export class TrashResponseDto extends createZodDto(TrashResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
//# sourceMappingURL=trash.dto.js.map