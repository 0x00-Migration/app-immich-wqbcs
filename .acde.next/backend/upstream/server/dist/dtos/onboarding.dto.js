import * as openapi from "@nestjs/swagger";
import { createZodDto } from 'nestjs-zod';
import z from 'zod';
const OnboardingSchema = z.object({
    isOnboarded: z.boolean().describe('Is user onboarded'),
});
export class OnboardingDto extends createZodDto(OnboardingSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class OnboardingResponseDto extends OnboardingDto {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
//# sourceMappingURL=onboarding.dto.js.map