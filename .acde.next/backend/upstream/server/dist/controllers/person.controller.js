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
var PersonController_1;
import * as openapi_import_1 from "../dtos/person.dto.js";
import * as openapi_import_2 from "../dtos/asset-ids.response.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Next, Param, Patch, Post, Put, Query, Res, } from '@nestjs/common';
import { ApiExcludeEndpoint, ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { AssetFaceUpdateDto, MergePersonDto, PeopleDeleteDto, PeopleUpdateDto, PeopleUsersUpsertDto, PersonCreateDto, PersonDeleteDto, PersonSearchDto, PersonUpdateDto, PersonUsersDeleteDto, PersonUsersSearchDto, } from "../dtos/person.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Auth, Authenticated, FileResponse } from "../middleware/auth.guard.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
import { PersonService } from "../services/person.service.js";
import { sendFile } from "../utils/file.js";
import { UUIDParamDto } from "../validation.js";
let PersonController = PersonController_1 = class PersonController {
    service;
    logger;
    constructor(service, logger) {
        this.service = service;
        this.logger = logger;
        this.logger.setContext(PersonController_1.name);
    }
    getAllPeople(auth, options) {
        return this.service.getAll(auth, options);
    }
    createPerson(auth, dto) {
        return this.service.create(auth, dto);
    }
    updatePeople(auth, dto) {
        return this.service.updateAll(auth, dto);
    }
    deletePeople(auth, dto) {
        return this.service.deleteAll(auth, dto);
    }
    getPerson(auth, { id }) {
        return this.service.getById(auth, id);
    }
    updatePerson(auth, { id }, dto) {
        return this.service.update(auth, id, dto);
    }
    updatePersonV3(auth, { id }, dto) {
        return this.service.update(auth, id, dto);
    }
    deletePerson(auth, { id }, dto) {
        return this.service.delete(auth, id, dto);
    }
    getPersonStatistics(auth, { id }) {
        return this.service.getStatistics(auth, id);
    }
    async getPersonThumbnail(res, next, auth, { id }) {
        await sendFile(res, next, () => this.service.getThumbnail(auth, id), this.logger);
    }
    reassignFaces(auth, { id }, dto) {
        return this.service.reassignFaces(auth, id, dto);
    }
    mergePeople(auth, dto) {
        return this.service.mergePeople(auth, dto);
    }
    mergePersonLegacy(auth, { id }, dto) {
        return this.service.mergePeople(auth, { ids: [id, ...dto.ids] });
    }
    getUsersForPeople(auth, dto) {
        return this.service.getUsersForPeople(auth, dto);
    }
    upsertPeopleUsers(auth, dto) {
        return this.service.upsertPeopleUsers(auth, dto);
    }
    removeUsersFromPeople(auth, dto) {
        return this.service.removeUsersFromPeople(auth, dto);
    }
};
__decorate([
    Get(),
    Authenticated({ permission: Permission.PersonRead }),
    Endpoint({
        summary: 'Get all people',
        description: 'Retrieve a list of all people.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.PeopleResponseDto }),
    __param(0, Auth()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, PersonSearchDto]),
    __metadata("design:returntype", Promise)
], PersonController.prototype, "getAllPeople", null);
__decorate([
    Post(),
    Authenticated({ permission: Permission.PersonCreate }),
    Endpoint({
        summary: 'Create a person',
        description: 'Create a new person that can have multiple faces assigned to them.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 201, type: openapi_import_1.PersonResponseDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, PersonCreateDto]),
    __metadata("design:returntype", Promise)
], PersonController.prototype, "createPerson", null);
__decorate([
    Put(),
    Authenticated({ permission: Permission.PersonUpdate }),
    Endpoint({
        summary: 'Update people',
        description: 'Bulk update multiple people at once.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_2.BulkIdResponseDto] }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, PeopleUpdateDto]),
    __metadata("design:returntype", Promise)
], PersonController.prototype, "updatePeople", null);
__decorate([
    Delete(),
    Authenticated({ permission: Permission.PersonDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Delete people',
        description: 'Bulk delete a list of people at once.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, PeopleDeleteDto]),
    __metadata("design:returntype", Promise)
], PersonController.prototype, "deletePeople", null);
__decorate([
    Get(':id'),
    Authenticated({ permission: Permission.PersonRead }),
    Endpoint({
        summary: 'Get a person',
        description: 'Retrieve a person by id.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.PersonResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], PersonController.prototype, "getPerson", null);
__decorate([
    Put(':id'),
    Authenticated({ permission: Permission.PersonUpdate }),
    Endpoint({
        summary: 'Update person',
        description: 'Update an individual person.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2').v3PatchMigration(),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.PersonResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        PersonUpdateDto]),
    __metadata("design:returntype", Promise)
], PersonController.prototype, "updatePerson", null);
__decorate([
    Patch(':id'),
    ApiExcludeEndpoint(),
    Authenticated({ permission: Permission.PersonUpdate }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.PersonResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        PersonUpdateDto]),
    __metadata("design:returntype", Promise)
], PersonController.prototype, "updatePersonV3", null);
__decorate([
    Delete(':id'),
    Authenticated({ permission: Permission.PersonDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Delete person',
        description: 'Delete an individual person.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto, PersonDeleteDto]),
    __metadata("design:returntype", Promise)
], PersonController.prototype, "deletePerson", null);
__decorate([
    Get(':id/statistics'),
    Authenticated({ permission: Permission.PersonStatistics }),
    Endpoint({
        summary: 'Get person statistics',
        description: 'Retrieve statistics about a specific person.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.PersonStatisticsResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], PersonController.prototype, "getPersonStatistics", null);
__decorate([
    Get(':id/thumbnail'),
    FileResponse(),
    Authenticated({ permission: Permission.PersonRead }),
    Endpoint({
        summary: 'Get person thumbnail',
        description: 'Retrieve the thumbnail file for a person.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Res()),
    __param(1, Next()),
    __param(2, Auth()),
    __param(3, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Function, Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], PersonController.prototype, "getPersonThumbnail", null);
__decorate([
    Put(':id/reassign'),
    Authenticated({ permission: Permission.PersonReassign }),
    Endpoint({
        summary: 'Reassign faces',
        description: 'Bulk reassign a list of faces to a different person.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.PersonResponseDto] }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        AssetFaceUpdateDto]),
    __metadata("design:returntype", Promise)
], PersonController.prototype, "reassignFaces", null);
__decorate([
    Post('merge'),
    Authenticated({ permission: Permission.PersonMerge }),
    HttpCode(HttpStatus.OK),
    Endpoint({
        summary: 'Merge people',
        description: 'Merge an ordered list of people together into a single person. The final name and birth date are always the first defined value, following the order. Also automatically merges people for other users in the cluster group, skipping people that would result in overriding a previously set name or birth date.',
        history: new HistoryBuilder().added('v3.2.1').stable('v3.2.1'),
    }),
    openapi.ApiResponse({ status: HttpStatus.OK, type: [openapi_import_2.BulkIdResponseDto] }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, MergePersonDto]),
    __metadata("design:returntype", Promise)
], PersonController.prototype, "mergePeople", null);
__decorate([
    Post(':id/merge'),
    Authenticated({ permission: Permission.PersonMerge }),
    HttpCode(HttpStatus.OK),
    Endpoint({
        summary: 'Merge people',
        description: 'Merge a list of people into the person specified in the path parameter.',
        history: new HistoryBuilder()
            .added('v1')
            .beta('v1')
            .stable('v2')
            .deprecated('v3.2.1', { replacementId: 'mergePeople' }),
    }),
    openapi.ApiResponse({ status: HttpStatus.OK, type: [openapi_import_2.BulkIdResponseDto] }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        MergePersonDto]),
    __metadata("design:returntype", Promise)
], PersonController.prototype, "mergePersonLegacy", null);
__decorate([
    Get('users'),
    Authenticated({ permission: Permission.PersonRead }),
    Endpoint({
        summary: 'Get people access',
        description: 'Retrieve a list of users and the people to which they have been given access',
        history: new HistoryBuilder().added('v3.3.0').beta('v3.3.0'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.PersonUsersResponseDto }),
    __param(0, Auth()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, PersonUsersSearchDto]),
    __metadata("design:returntype", Promise)
], PersonController.prototype, "getUsersForPeople", null);
__decorate([
    Put('users'),
    Authenticated({ permission: Permission.PersonUpdate }),
    Endpoint({
        summary: 'Upsert user access',
        description: 'Give users access to people',
        history: new HistoryBuilder().added('v3.3.0').beta('v3.3.0'),
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, PeopleUsersUpsertDto]),
    __metadata("design:returntype", Promise)
], PersonController.prototype, "upsertPeopleUsers", null);
__decorate([
    Delete('users'),
    Authenticated({ permission: Permission.PersonUpdate }),
    Endpoint({
        summary: 'Remove users from people',
        description: 'Remove user access to people',
        history: new HistoryBuilder().added('v3.3.0').beta('v3.3.0'),
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, PersonUsersDeleteDto]),
    __metadata("design:returntype", Promise)
], PersonController.prototype, "removeUsersFromPeople", null);
PersonController = PersonController_1 = __decorate([
    ApiTags(ApiTag.People),
    Controller('people'),
    __metadata("design:paramtypes", [PersonService,
        LoggingRepository])
], PersonController);
export { PersonController };
//# sourceMappingURL=person.controller.js.map