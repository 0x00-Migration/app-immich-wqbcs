var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import * as openapi from "@nestjs/swagger";
import { Controller, Get, Header } from '@nestjs/common';
import { ApiExcludeEndpoint } from '@nestjs/swagger';
import { Authenticated } from "../middleware/auth.guard.js";
import { PasskeyService } from "../services/passkey.service.js";
import { SystemConfigService } from "../services/system-config.service.js";
let AppController = class AppController {
    service;
    passkeyService;
    constructor(service, passkeyService) {
        this.service = service;
        this.passkeyService = passkeyService;
    }
    getImmichWellKnown() {
        return {
            api: {
                endpoint: '/api',
            },
        };
    }
    getWebAuthnWellKnown() {
        return this.passkeyService.getWellKnown();
    }
    getCustomCss() {
        return this.service.getCustomCss();
    }
};
__decorate([
    ApiExcludeEndpoint(),
    Get('.well-known/immich'),
    Authenticated({ public: true }),
    openapi.ApiResponse({ status: 200 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AppController.prototype, "getImmichWellKnown", null);
__decorate([
    ApiExcludeEndpoint(),
    Get('.well-known/webauthn'),
    Authenticated({ public: true }),
    openapi.ApiResponse({ status: 200 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AppController.prototype, "getWebAuthnWellKnown", null);
__decorate([
    ApiExcludeEndpoint(),
    Get('custom.css'),
    Authenticated({ public: true }),
    Header('Content-Type', 'text/css'),
    openapi.ApiResponse({ status: 200, type: String }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AppController.prototype, "getCustomCss", null);
AppController = __decorate([
    Controller(),
    __metadata("design:paramtypes", [SystemConfigService,
        PasskeyService])
], AppController);
export { AppController };
//# sourceMappingURL=app.controller.js.map