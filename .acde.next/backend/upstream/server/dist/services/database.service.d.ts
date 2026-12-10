import { BaseService } from "./base.service.js";
export declare class DatabaseService extends BaseService {
    onBootstrap(): Promise<void>;
    private checkSchemaDrift;
    private createExtension;
    private updateExtension;
    private dropExtension;
}
