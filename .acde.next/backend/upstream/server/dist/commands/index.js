import { GrantAdminCommand, PromptEmailQuestion, RevokeAdminCommand } from "./grant-admin.js";
import { ListUsersCommand } from "./list-users.command.js";
import { DisableMaintenanceModeCommand, EnableMaintenanceModeCommand } from "./maintenance-mode.js";
import { ChangeMediaLocationCommand, PromptConfirmMoveQuestions, PromptMediaLocationQuestions, } from "./media-location.command.js";
import { DisableOAuthLogin, EnableOAuthLogin } from "./oauth-login.js";
import { DisablePasswordLoginCommand, EnablePasswordLoginCommand } from "./password-login.js";
import { PromptPasswordResetQuestions, ResetAdminPasswordCommand } from "./reset-admin-password.command.js";
import { SchemaCheck } from "./schema-check.js";
import { VersionCommand } from "./version.command.js";
export const commandsAndQuestions = [
    ResetAdminPasswordCommand,
    PromptPasswordResetQuestions,
    PromptEmailQuestion,
    EnablePasswordLoginCommand,
    DisablePasswordLoginCommand,
    EnableMaintenanceModeCommand,
    DisableMaintenanceModeCommand,
    EnableOAuthLogin,
    DisableOAuthLogin,
    ListUsersCommand,
    VersionCommand,
    GrantAdminCommand,
    RevokeAdminCommand,
    ChangeMediaLocationCommand,
    PromptMediaLocationQuestions,
    PromptConfirmMoveQuestions,
    SchemaCheck,
];
//# sourceMappingURL=index.js.map