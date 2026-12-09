import * as openapi from "@nestjs/swagger";
import { createZodDto } from 'nestjs-zod';
import { UserLicenseSchema } from "./user.dto.js";
const LicenseKeySchema = UserLicenseSchema.pick({
    licenseKey: true,
    activationKey: true,
}).meta({ id: 'LicenseKeyDto' });
const LicenseResponseSchema = UserLicenseSchema.meta({ id: 'LicenseResponseDto' });
export class LicenseKeyDto extends createZodDto(LicenseKeySchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class LicenseResponseDto extends createZodDto(LicenseResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
//# sourceMappingURL=license.dto.js.map