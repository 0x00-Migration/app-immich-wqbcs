import type { Response } from 'express';
import { ActivityCreateDto, ActivityDto, ActivityResponseDto, ActivitySearchDto, ActivityStatisticsResponseDto } from "../dtos/activity.dto.js";
import type { AuthDto } from "../dtos/auth.dto.js";
import { ActivityService } from "../services/activity.service.js";
import { UUIDParamDto } from "../validation.js";
export declare class ActivityController {
    private service;
    constructor(service: ActivityService);
    getActivities(auth: AuthDto, dto: ActivitySearchDto): Promise<ActivityResponseDto[]>;
    createActivity(auth: AuthDto, dto: ActivityCreateDto, res: Response): Promise<ActivityResponseDto>;
    getActivityStatistics(auth: AuthDto, dto: ActivityDto): Promise<ActivityStatisticsResponseDto>;
    deleteActivity(auth: AuthDto, { id }: UUIDParamDto): Promise<void>;
}
