var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import * as openapi_import_1 from "../dtos/map.dto.js";
import * as openapi from "@nestjs/swagger";
import { Controller, Get, HttpCode, HttpStatus, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { MapMarkerDto, MapReverseGeocodeDto, } from "../dtos/map.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Auth, Authenticated } from "../middleware/auth.guard.js";
import { MapService } from "../services/map.service.js";
let MapController = class MapController {
    service;
    constructor(service) {
        this.service = service;
    }
    getMapMarkers(auth, options) {
        return this.service.getMapMarkers(auth, options);
    }
    reverseGeocode(dto) {
        return this.service.reverseGeocode(dto);
    }
};
__decorate([
    Get('markers'),
    Authenticated({ permission: Permission.MapRead }),
    Endpoint({
        summary: 'Retrieve map markers',
        description: 'Retrieve a list of latitude and longitude coordinates for every asset with location data.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.MapMarkerResponseDto] }),
    __param(0, Auth()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, MapMarkerDto]),
    __metadata("design:returntype", Promise)
], MapController.prototype, "getMapMarkers", null);
__decorate([
    Get('reverse-geocode'),
    Authenticated({ permission: Permission.MapSearch }),
    HttpCode(HttpStatus.OK),
    Endpoint({
        summary: 'Reverse geocode coordinates',
        description: 'Retrieve location information (e.g., city, country) for given latitude and longitude coordinates.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.OK, type: [openapi_import_1.MapReverseGeocodeResponseDto] }),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [MapReverseGeocodeDto]),
    __metadata("design:returntype", Promise)
], MapController.prototype, "reverseGeocode", null);
MapController = __decorate([
    ApiTags(ApiTag.Map),
    Controller('map'),
    __metadata("design:paramtypes", [MapService])
], MapController);
export { MapController };
//# sourceMappingURL=map.controller.js.map