import type { AuthDto } from "../dtos/auth.dto.js";
import { PartnerCreateDto, PartnerResponseDto, PartnerSearchDto, PartnerUpdateDto } from "../dtos/partner.dto.js";
import { PartnerService } from "../services/partner.service.js";
import { UUIDParamDto } from "../validation.js";
export declare class PartnerController {
    private service;
    constructor(service: PartnerService);
    getPartners(auth: AuthDto, dto: PartnerSearchDto): Promise<PartnerResponseDto[]>;
    createPartner(auth: AuthDto, dto: PartnerCreateDto): Promise<PartnerResponseDto>;
    createPartnerDeprecated(auth: AuthDto, { id }: UUIDParamDto): Promise<PartnerResponseDto>;
    updatePartner(auth: AuthDto, { id }: UUIDParamDto, dto: PartnerUpdateDto): Promise<PartnerResponseDto>;
    removePartner(auth: AuthDto, { id }: UUIDParamDto): Promise<void>;
}
