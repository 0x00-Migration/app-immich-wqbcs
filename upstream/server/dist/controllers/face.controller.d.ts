import type { AuthDto } from "../dtos/auth.dto.js";
import { AssetFaceCreateDto, AssetFaceDeleteDto, AssetFaceResponseDto, FaceDto, PersonResponseDto } from "../dtos/person.dto.js";
import { PersonService } from "../services/person.service.js";
import { UUIDParamDto } from "../validation.js";
export declare class FaceController {
    private service;
    constructor(service: PersonService);
    createFace(auth: AuthDto, dto: AssetFaceCreateDto): Promise<void>;
    getFaces(auth: AuthDto, dto: FaceDto): Promise<AssetFaceResponseDto[]>;
    reassignFacesById(auth: AuthDto, { id }: UUIDParamDto, dto: FaceDto): Promise<PersonResponseDto>;
    deleteFace(auth: AuthDto, { id }: UUIDParamDto, dto: AssetFaceDeleteDto): Promise<void>;
}
