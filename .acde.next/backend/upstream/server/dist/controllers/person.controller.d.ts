import type { NextFunction, Response } from 'express';
import { BulkIdResponseDto } from "../dtos/asset-ids.response.dto.js";
import type { AuthDto } from "../dtos/auth.dto.js";
import { AssetFaceUpdateDto, MergePersonDto, PeopleDeleteDto, PeopleResponseDto, PeopleUpdateDto, PeopleUsersUpsertDto, PersonCreateDto, PersonDeleteDto, PersonResponseDto, PersonSearchDto, PersonStatisticsResponseDto, PersonUpdateDto, PersonUsersDeleteDto, PersonUsersResponseDto, PersonUsersSearchDto } from "../dtos/person.dto.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
import { PersonService } from "../services/person.service.js";
import { UUIDParamDto } from "../validation.js";
export declare class PersonController {
    private service;
    private logger;
    constructor(service: PersonService, logger: LoggingRepository);
    getAllPeople(auth: AuthDto, options: PersonSearchDto): Promise<PeopleResponseDto>;
    createPerson(auth: AuthDto, dto: PersonCreateDto): Promise<PersonResponseDto>;
    updatePeople(auth: AuthDto, dto: PeopleUpdateDto): Promise<BulkIdResponseDto[]>;
    deletePeople(auth: AuthDto, dto: PeopleDeleteDto): Promise<void>;
    getPerson(auth: AuthDto, { id }: UUIDParamDto): Promise<PersonResponseDto>;
    updatePerson(auth: AuthDto, { id }: UUIDParamDto, dto: PersonUpdateDto): Promise<PersonResponseDto>;
    updatePersonV3(auth: AuthDto, { id }: UUIDParamDto, dto: PersonUpdateDto): Promise<PersonResponseDto>;
    deletePerson(auth: AuthDto, { id }: UUIDParamDto, dto: PersonDeleteDto): Promise<void>;
    getPersonStatistics(auth: AuthDto, { id }: UUIDParamDto): Promise<PersonStatisticsResponseDto>;
    getPersonThumbnail(res: Response, next: NextFunction, auth: AuthDto, { id }: UUIDParamDto): Promise<void>;
    reassignFaces(auth: AuthDto, { id }: UUIDParamDto, dto: AssetFaceUpdateDto): Promise<PersonResponseDto[]>;
    mergePeople(auth: AuthDto, dto: MergePersonDto): Promise<BulkIdResponseDto[]>;
    mergePersonLegacy(auth: AuthDto, { id }: UUIDParamDto, dto: MergePersonDto): Promise<BulkIdResponseDto[]>;
    getUsersForPeople(auth: AuthDto, dto: PersonUsersSearchDto): Promise<PersonUsersResponseDto>;
    upsertPeopleUsers(auth: AuthDto, dto: PeopleUsersUpsertDto): Promise<void>;
    removeUsersFromPeople(auth: AuthDto, dto: PersonUsersDeleteDto): Promise<void>;
}
