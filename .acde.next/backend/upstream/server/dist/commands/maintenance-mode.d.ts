import { CommandRunner } from 'nest-commander';
import { CliService } from "../services/cli.service.js";
export declare class EnableMaintenanceModeCommand extends CommandRunner {
    private service;
    constructor(service: CliService);
    run(): Promise<void>;
}
export declare class DisableMaintenanceModeCommand extends CommandRunner {
    private service;
    constructor(service: CliService);
    run(): Promise<void>;
}
