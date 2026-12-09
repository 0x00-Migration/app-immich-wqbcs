import type { Request, Response } from 'express';
import { LoginResponseDto, type AuthDto } from "../dtos/auth.dto.js";
import { PasskeyAuthenticationFinishDto, PasskeyAuthenticationOptionsDto, PasskeyRegistrationFinishDto, PasskeyRegistrationOptionsDto, PasskeyResponseDto, PasskeySearchDto, PasskeyUpdateDto } from "../dtos/passkey.dto.js";
import type { LoginDetails } from "../services/auth.service.js";
import { PasskeyService } from "../services/passkey.service.js";
import { UUIDParamDto } from "../validation.js";
export declare class PasskeyController {
    private service;
    constructor(service: PasskeyService);
    startRegistration(request: Request, auth: AuthDto): Promise<PasskeyRegistrationOptionsDto>;
    finishRegistration(request: Request, auth: AuthDto, dto: PasskeyRegistrationFinishDto, loginDetails: LoginDetails): Promise<PasskeyResponseDto>;
    startAuthentication(request: Request): Promise<PasskeyAuthenticationOptionsDto>;
    finishAuthentication(request: Request, res: Response, dto: PasskeyAuthenticationFinishDto, loginDetails: LoginDetails): Promise<LoginResponseDto>;
    searchPasskeys(auth: AuthDto, dto: PasskeySearchDto): Promise<PasskeyResponseDto[]>;
    getPasskey(auth: AuthDto, { id }: UUIDParamDto): Promise<PasskeyResponseDto>;
    updatePasskey(auth: AuthDto, { id }: UUIDParamDto, dto: PasskeyUpdateDto): Promise<PasskeyResponseDto>;
    deletePasskey(auth: AuthDto, { id }: UUIDParamDto): Promise<void>;
}
