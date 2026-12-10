import { CommandRunner } from 'nest-commander';
import { CliService } from "../services/cli.service.js";
export declare class EnableOAuthLogin extends CommandRunner {
    private service;
    constructor(service: CliService);
    run(): Promise<void>;
}
export declare class DisableOAuthLogin extends CommandRunner {
    private service;
    constructor(service: CliService);
    run(): Promise<void>;
}
