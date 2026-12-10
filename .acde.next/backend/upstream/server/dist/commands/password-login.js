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
import { CliService } from "../services/cli.service.js";
let EnablePasswordLoginCommand = class EnablePasswordLoginCommand extends CommandRunner {
    service;
    constructor(service) {
        super();
        this.service = service;
    }
    async run() {
        await this.service.enablePasswordLogin();
        console.log('Password login has been enabled.');
    }
};
EnablePasswordLoginCommand = __decorate([
    Command({
        name: 'enable-password-login',
        description: 'Enable password login',
    }),
    __metadata("design:paramtypes", [CliService])
], EnablePasswordLoginCommand);
export { EnablePasswordLoginCommand };
let DisablePasswordLoginCommand = class DisablePasswordLoginCommand extends CommandRunner {
    service;
    constructor(service) {
        super();
        this.service = service;
    }
    async run() {
        await this.service.disablePasswordLogin();
        console.log('Password login has been disabled.');
    }
};
DisablePasswordLoginCommand = __decorate([
    Command({
        name: 'disable-password-login',
        description: 'Disable password login',
    }),
    __metadata("design:paramtypes", [CliService])
], DisablePasswordLoginCommand);
export { DisablePasswordLoginCommand };
//# sourceMappingURL=password-login.js.map