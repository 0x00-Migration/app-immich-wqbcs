import { AuthDto } from "../dtos/auth.dto.js";
import { PartnerCreateDto, PartnerResponseDto, PartnerSearchDto, PartnerUpdateDto } from "../dtos/partner.dto.js";
import { BaseService } from "./base.service.js";
export declare class PartnerService extends BaseService {
    create(auth: AuthDto, { sharedWithId }: PartnerCreateDto): Promise<PartnerResponseDto>;
    remove(auth: AuthDto, sharedWithId: string): Promise<void>;
    search(auth: AuthDto, { direction }: PartnerSearchDto): Promise<PartnerResponseDto[]>;
    update(auth: AuthDto, sharedById: string, dto: PartnerUpdateDto): Promise<PartnerResponseDto>;
    private mapPartner;
}
