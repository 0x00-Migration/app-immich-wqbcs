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
    return (admin) => {
        const { id, oauthId, email, name } = admin;
        console.log(`Found Admin:
- ID=${id}
- OAuth ID=${oauthId}
- Email=${email}
- Name=${name}`);
        return inquirer.ask('prompt-password-reset', {});
    };
};
let ResetAdminPasswordCommand = class ResetAdminPasswordCommand extends CommandRunner {
    service;
    inquirer;
    constructor(service, inquirer) {
        super();
        this.service = service;
        this.inquirer = inquirer;
    }
    async run() {
        try {
            const { password, provided } = await this.service.resetAdminPassword(prompt(this.inquirer));
            if (provided) {
                console.log(`The admin password has been updated.`);
            }
            else {
                console.log(`The admin password has been updated to:\n${password}`);
            }
        }
        catch (error) {
            console.error(error);
            console.error('Unable to reset admin password');
        }
    }
};
ResetAdminPasswordCommand = __decorate([
    Command({
        name: 'reset-admin-password',
        description: 'Reset the admin password',
    }),
    __metadata("design:paramtypes", [CliService,
        InquirerService])
], ResetAdminPasswordCommand);
export { ResetAdminPasswordCommand };
let PromptPasswordResetQuestions = class PromptPasswordResetQuestions {
    parsePassword(value) {
        return value;
    }
    parseInvalidate(value) {
        return value;
    }
};
__decorate([
    Question({
        message: 'Please choose a new password (optional)',
        name: 'newPassword',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PromptPasswordResetQuestions.prototype, "parsePassword", null);
__decorate([
    Question({
        type: 'confirm',
        message: 'Invalidate existing sessions?',
        default: true,
        name: 'invalidateSessions',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Boolean]),
    __metadata("design:returntype", Boolean)
], PromptPasswordResetQuestions.prototype, "parseInvalidate", null);
PromptPasswordResetQuestions = __decorate([
    QuestionSet({ name: 'prompt-password-reset' })
], PromptPasswordResetQuestions);
export { PromptPasswordResetQuestions };
//# sourceMappingURL=reset-admin-password.command.js.map