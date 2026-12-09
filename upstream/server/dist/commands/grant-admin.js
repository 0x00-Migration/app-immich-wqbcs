var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Command, CommandRunner, InquirerService, Question, QuestionSet } from 'nest-commander';
import { CliService } from "../services/cli.service.js";
const prompt = (inquirer) => {
    return function ask() {
        return inquirer.ask('prompt-email', {}).then(({ email }) => email);
    };
};
let GrantAdminCommand = class GrantAdminCommand extends CommandRunner {
    service;
    inquirer;
    constructor(service, inquirer) {
        super();
        this.service = service;
        this.inquirer = inquirer;
    }
    async run() {
        try {
            const email = await prompt(this.inquirer)();
            await this.service.grantAdminAccess(email);
            console.debug('Admin access has been granted to', email);
        }
        catch (error) {
            console.error(error);
            console.error('Unable to grant admin access to user');
        }
    }
};
GrantAdminCommand = __decorate([
    Command({
        name: 'grant-admin',
        description: 'Grant admin privileges to a user (by email)',
    }),
    __metadata("design:paramtypes", [CliService,
        InquirerService])
], GrantAdminCommand);
export { GrantAdminCommand };
let RevokeAdminCommand = class RevokeAdminCommand extends CommandRunner {
    service;
    inquirer;
    constructor(service, inquirer) {
        super();
        this.service = service;
        this.inquirer = inquirer;
    }
    async run() {
        try {
            const email = await prompt(this.inquirer)();
            await this.service.revokeAdminAccess(email);
            console.debug('Admin access has been revoked from', email);
        }
        catch (error) {
            console.error(error);
            console.error('Unable to revoke admin access from user');
        }
    }
};
RevokeAdminCommand = __decorate([
    Command({
        name: 'revoke-admin',
        description: 'Revoke admin privileges from a user (by email)',
    }),
    __metadata("design:paramtypes", [CliService,
        InquirerService])
], RevokeAdminCommand);
export { RevokeAdminCommand };
let PromptEmailQuestion = class PromptEmailQuestion {
    parseEmail(value) {
        return value;
    }
};
__decorate([
    Question({
        message: 'Please enter the user email: ',
        name: 'email',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PromptEmailQuestion.prototype, "parseEmail", null);
PromptEmailQuestion = __decorate([
    QuestionSet({ name: 'prompt-email' })
], PromptEmailQuestion);
export { PromptEmailQuestion };
//# sourceMappingURL=grant-admin.js.map