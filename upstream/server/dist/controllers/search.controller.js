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
import * as openapi_import_1 from "../dtos/search.dto.js";
import * as openapi_import_2 from "../dtos/asset-response.dto.js";
import * as openapi_import_3 from "../dtos/person.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Get, HttpCode, HttpStatus, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { LargeAssetSearchDto, MetadataSearchDto, RandomSearchDto, SearchPeopleDto, SearchPlacesDto, SearchSuggestionRequestDto, SmartSearchDto, StatisticsSearchDto, } from "../dtos/search.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Auth, Authenticated } from "../middleware/auth.guard.js";
import { SearchService } from "../services/search.service.js";
let SearchController = class SearchController {
    service;
    constructor(service) {
        this.service = service;
    }
    searchAssets(auth, dto) {
        return this.service.searchMetadata(auth, dto);
    }
    searchAssetStatistics(auth, dto) {
        return this.service.searchStatistics(auth, dto);
    }
    searchRandom(auth, dto) {
        return this.service.searchRandom(auth, dto);
    }
    searchLargeAssets(auth, dto) {
        return this.service.searchLargeAssets(auth, dto);
    }
    searchSmart(auth, dto) {
        return this.service.searchSmart(auth, dto);
    }
    getExploreData(auth) {
        return this.service.getExploreData(auth);
    }
    searchPerson(auth, dto) {
        return this.service.searchPerson(auth, dto);
    }
    searchPlaces(dto) {
        return this.service.searchPlaces(dto);
    }
    getAssetsByCity(auth) {
        return this.service.getAssetsByCity(auth);
    }
    getSearchSuggestions(auth, dto) {
        return this.service.getSearchSuggestions(auth, dto);
    }
};
__decorate([
    Post('metadata'),
    Authenticated({ permission: Permission.AssetRead, sharedLink: true }),
    HttpCode(HttpStatus.OK),
    Endpoint({
        summary: 'Search assets by metadata',
        description: 'Search for assets based on various metadata criteria.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.OK, type: openapi_import_1.SearchResponseDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, MetadataSearchDto]),
    __metadata("design:returntype", Promise)
], SearchController.prototype, "searchAssets", null);
__decorate([
    Post('statistics'),
    Authenticated({ permission: Permission.AssetStatistics }),
    HttpCode(HttpStatus.OK),
    Endpoint({
        summary: 'Search asset statistics',
        description: 'Retrieve statistical data about assets based on search criteria, such as the total matching count.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.OK, type: openapi_import_1.SearchStatisticsResponseDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, StatisticsSearchDto]),
    __metadata("design:returntype", Promise)
], SearchController.prototype, "searchAssetStatistics", null);
__decorate([
    Post('random'),
    Authenticated({ permission: Permission.AssetRead }),
    HttpCode(HttpStatus.OK),
    Endpoint({
        summary: 'Search random assets',
        description: 'Retrieve a random selection of assets based on the provided criteria.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.OK, type: [openapi_import_2.AssetResponseDto] }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, RandomSearchDto]),
    __metadata("design:returntype", Promise)
], SearchController.prototype, "searchRandom", null);
__decorate([
    Post('large-assets'),
    Authenticated({ permission: Permission.AssetRead }),
    HttpCode(HttpStatus.OK),
    Endpoint({
        summary: 'Search large assets',
        description: 'Search for assets that are considered large based on specified criteria.',
        history: new HistoryBuilder()
            .added('v1')
            .beta('v1')
            .stable('v2')
            .deprecated('v3.2.0', { replacementId: 'searchAssets' }),
    }),
    openapi.ApiResponse({ status: HttpStatus.OK, type: [openapi_import_2.AssetResponseDto] }),
    __param(0, Auth()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, LargeAssetSearchDto]),
    __metadata("design:returntype", Promise)
], SearchController.prototype, "searchLargeAssets", null);
__decorate([
    Post('smart'),
    Authenticated({ permission: Permission.AssetRead }),
    HttpCode(HttpStatus.OK),
    Endpoint({
        summary: 'Smart asset search',
        description: 'Perform a smart search for assets by using machine learning vectors to determine relevance.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.OK, type: openapi_import_1.SearchResponseDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, SmartSearchDto]),
    __metadata("design:returntype", Promise)
], SearchController.prototype, "searchSmart", null);
__decorate([
    Get('explore'),
    Authenticated({ permission: Permission.AssetRead }),
    Endpoint({
        summary: 'Retrieve explore data',
        description: 'Retrieve data for the explore section, such as popular people and places.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.SearchExploreResponseDto] }),
    __param(0, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SearchController.prototype, "getExploreData", null);
__decorate([
    Get('person'),
    Authenticated({ permission: Permission.PersonRead }),
    Endpoint({
        summary: 'Search people',
        description: 'Search for people by name.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_3.PersonResponseDto] }),
    __param(0, Auth()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, SearchPeopleDto]),
    __metadata("design:returntype", Promise)
], SearchController.prototype, "searchPerson", null);
__decorate([
    Get('places'),
    Authenticated({ permission: Permission.AssetRead }),
    Endpoint({
        summary: 'Search places',
        description: 'Search for places by name.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.PlacesResponseDto] }),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [SearchPlacesDto]),
    __metadata("design:returntype", Promise)
], SearchController.prototype, "searchPlaces", null);
__decorate([
    Get('cities'),
    Authenticated({ permission: Permission.AssetRead }),
    Endpoint({
        summary: 'Retrieve assets by city',
        description: 'Retrieve a list of assets with each asset belonging to a different city. This endpoint is used on the places pages to show a single thumbnail for each city the user has assets in.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_2.AssetResponseDto] }),
    __param(0, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SearchController.prototype, "getAssetsByCity", null);
__decorate([
    Get('suggestions'),
    Authenticated({ permission: Permission.AssetRead }),
    Endpoint({
        summary: 'Retrieve search suggestions',
        description: 'Retrieve search suggestions based on partial input. This endpoint is used for typeahead search features.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [String] }),
    __param(0, Auth()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, SearchSuggestionRequestDto]),
    __metadata("design:returntype", Promise)
], SearchController.prototype, "getSearchSuggestions", null);
SearchController = __decorate([
    ApiTags(ApiTag.Search),
    Controller('search'),
    __metadata("design:paramtypes", [SearchService])
], SearchController);
export { SearchController };
//# sourceMappingURL=search.controller.js.map