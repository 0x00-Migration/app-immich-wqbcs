var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Command, CommandRunner } from 'nest-commander';
import { VersionService } from "../services/version.service.js";
let VersionCommand = class VersionCommand extends CommandRunner {
    service;
    constructor(service) {
        super();
        this.service = service;
    }
    run() {
        try {
            const version = this.service.getVersion();
            console.log(`v${version.major}.${version.minor}.${version.patch}`);
        }
        catch (error) {
            console.error(error);
            console.error('Unable to get version');
        }
        return Promise.resolve();
    }
};
VersionCommand = __decorate([
    Command({
        name: 'version',
        description: 'Print Immich version',
    }),
    __metadata("design:paramtypes", [VersionService])
], VersionCommand);
export { VersionCommand };
//# sourceMappingURL=version.command.js.map