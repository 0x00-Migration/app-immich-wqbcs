import type { Request, Response } from 'express';
import { AuthStatusResponseDto, ChangePasswordDto, LoginCredentialDto, LoginResponseDto, LogoutResponseDto, PinCodeChangeDto, PinCodeResetDto, PinCodeSetupDto, SessionUnlockDto, SignUpDto, ValidateAccessTokenResponseDto, type AuthDto } from "../dtos/auth.dto.js";
import { UserAdminResponseDto } from "../dtos/user.dto.js";
import { AuthService, type LoginDetails } from "../services/auth.service.js";
export declare class AuthController {
    private service;
    constructor(service: AuthService);
    login(res: Response, loginCredential: LoginCredentialDto, loginDetails: LoginDetails): Promise<LoginResponseDto>;
    signUpAdmin(dto: SignUpDto): Promise<UserAdminResponseDto>;
    validateAccessToken(): ValidateAccessTokenResponseDto;
    changePassword(auth: AuthDto, dto: ChangePasswordDto): Promise<UserAdminResponseDto>;
    logout(request: Request, res: Response, auth: AuthDto): Promise<LogoutResponseDto>;
    getAuthStatus(auth: AuthDto): Promise<AuthStatusResponseDto>;
    setupPinCode(auth: AuthDto, dto: PinCodeSetupDto): Promise<void>;
    changePinCode(auth: AuthDto, dto: PinCodeChangeDto): Promise<void>;
    resetPinCode(auth: AuthDto, dto: PinCodeResetDto): Promise<void>;
    unlockAuthSession(auth: AuthDto, dto: SessionUnlockDto): Promise<void>;
    lockAuthSession(auth: AuthDto): Promise<void>;
}
