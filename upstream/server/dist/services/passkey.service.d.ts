import { IncomingHttpHeaders } from 'node:http';
import { AuthDto, LoginResponseDto } from "../dtos/auth.dto.js";
import { PasskeyAuthenticationFinishDto, PasskeyAuthenticationOptionsDto, PasskeyRegistrationFinishDto, PasskeyRegistrationOptionsDto, PasskeyResponseDto, PasskeySearchDto, PasskeyUpdateDto } from "../dtos/passkey.dto.js";
import { JobStatus } from "../enum.js";
import type { LoginDetails } from "./auth.service.js";
import { BaseService } from "./base.service.js";
export declare class PasskeyService extends BaseService {
    startRegistration(auth: AuthDto, headers: IncomingHttpHeaders): Promise<PasskeyRegistrationOptionsDto>;
    finishRegistration(auth: AuthDto, dto: PasskeyRegistrationFinishDto, headers: IncomingHttpHeaders, loginDetails: LoginDetails): Promise<PasskeyResponseDto>;
    startAuthentication(headers: IncomingHttpHeaders): Promise<PasskeyAuthenticationOptionsDto>;
    finishAuthentication(dto: PasskeyAuthenticationFinishDto, headers: IncomingHttpHeaders, loginDetails: LoginDetails): Promise<LoginResponseDto>;
    search(auth: AuthDto, dto: PasskeySearchDto): Promise<PasskeyResponseDto[]>;
    get(auth: AuthDto, id: string): Promise<PasskeyResponseDto>;
    update(auth: AuthDto, id: string, dto: PasskeyUpdateDto): Promise<PasskeyResponseDto>;
    delete(auth: AuthDto, id: string): Promise<void>;
    private requireSession;
    getWellKnown(): Promise<{
        origins: string[];
    }>;
    handleCleanup(): Promise<JobStatus>;
    private requireEnabled;
    private getRelyingParty;
}
