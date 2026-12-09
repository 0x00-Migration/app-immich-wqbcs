var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
import * as openapi from "@nestjs/swagger";
import { ApiProperty } from '@nestjs/swagger';
import { createZodDto } from 'nestjs-zod';
import z from 'zod';
import { UploadFieldName } from "./asset-media.dto.js";
import { isoDatetimeToDate } from "../validation.js";
export class CreateProfileImageDto {
    [_a = UploadFieldName.PROFILE_DATA];
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
__decorate([
    ApiProperty({ type: 'string', format: 'binary', description: 'Profile image file' }),
    __metadata("design:type", Object)
], CreateProfileImageDto.prototype, _a, void 0);
const CreateProfileImageResponseSchema = z
    .object({
    userId: z.uuidv4().describe('User ID'),
    profileChangedAt: isoDatetimeToDate.describe('Profile image change date'),
    profileImagePath: z.string().describe('Profile image file path'),
})
    .meta({ id: 'CreateProfileImageResponseDto' });
export class CreateProfileImageResponseDto extends createZodDto(CreateProfileImageResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
//# sourceMappingURL=user-profile.dto.js.map