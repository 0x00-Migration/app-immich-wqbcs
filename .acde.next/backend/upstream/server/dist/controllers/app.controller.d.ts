import { PasskeyService } from "../services/passkey.service.js";
import { SystemConfigService } from "../services/system-config.service.js";
export declare class AppController {
    private service;
    private passkeyService;
    constructor(service: SystemConfigService, passkeyService: PasskeyService);
    getImmichWellKnown(): {
        api: {
            endpoint: string;
        };
    };
    getWebAuthnWellKnown(): Promise<{
        origins: string[];
    }>;
    getCustomCss(): Promise<string>;
}
