import { AuthDto } from "../dtos/auth.dto.js";
import { BaseService } from "./base.service.js";
export declare class AuthAdminService extends BaseService {
    unlinkAll(_auth: AuthDto): Promise<void>;
}
