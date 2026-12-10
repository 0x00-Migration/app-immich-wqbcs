import { CommandRunner } from 'nest-commander';
import { CliService } from "../services/cli.service.js";
export declare class ListUsersCommand extends CommandRunner {
    private service;
    constructor(service: CliService);
    run(): Promise<void>;
}
