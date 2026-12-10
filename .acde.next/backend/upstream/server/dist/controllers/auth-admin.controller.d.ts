import type { AuthDto } from "../dtos/auth.dto.js";
import { AuthAdminService } from "../services/auth-admin.service.js";
export declare class AuthAdminController {
    private service;
    constructor(service: AuthAdminService);
    unlinkAllOAuthAccountsAdmin(auth: AuthDto): Promise<void>;
}
