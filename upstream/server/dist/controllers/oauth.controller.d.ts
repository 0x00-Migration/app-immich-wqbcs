import { HttpStatus } from '@nestjs/common';
import type { Request, Response } from 'express';
import { LoginResponseDto, OAuthAuthorizeResponseDto, OAuthBackchannelLogoutDto, OAuthCallbackDto, OAuthConfigDto, type AuthDto } from "../dtos/auth.dto.js";
import { UserAdminResponseDto } from "../dtos/user.dto.js";
import { AuthService, type LoginDetails } from "../services/auth.service.js";
export declare class OAuthController {
    private service;
    constructor(service: AuthService);
    redirectOAuthToMobile(request: Request): {
        url: string;
        statusCode: HttpStatus;
    };
    startOAuth(dto: OAuthConfigDto, res: Response, loginDetails: LoginDetails): Promise<OAuthAuthorizeResponseDto>;
    finishOAuth(request: Request, res: Response, dto: OAuthCallbackDto, loginDetails: LoginDetails): Promise<LoginResponseDto>;
    linkOAuthAccount(request: Request, auth: AuthDto, dto: OAuthCallbackDto): Promise<UserAdminResponseDto>;
    unlinkOAuthAccount(auth: AuthDto): Promise<UserAdminResponseDto>;
    logoutOAuth(dto: OAuthBackchannelLogoutDto): Promise<void>;
}
