import { CommandRunner, InquirerService } from 'nest-commander';
import { CliService } from "../services/cli.service.js";
export declare class GrantAdminCommand extends CommandRunner {
    private service;
    private inquirer;
    constructor(service: CliService, inquirer: InquirerService);
    run(): Promise<void>;
}
export declare class RevokeAdminCommand extends CommandRunner {
    private service;
    private inquirer;
    constructor(service: CliService, inquirer: InquirerService);
    run(): Promise<void>;
}
export declare class PromptEmailQuestion {
    parseEmail(value: string): string;
}
