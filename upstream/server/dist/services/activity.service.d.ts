import { ActivityCreateDto, ActivityDto, ActivityResponseDto, ActivitySearchDto, ActivityStatisticsResponseDto, MaybeDuplicate } from "../dtos/activity.dto.js";
import { AuthDto } from "../dtos/auth.dto.js";
import { BaseService } from "./base.service.js";
export declare class ActivityService extends BaseService {
    getAll(auth: AuthDto, dto: ActivitySearchDto): Promise<ActivityResponseDto[]>;
    getStatistics(auth: AuthDto, dto: ActivityDto): Promise<ActivityStatisticsResponseDto>;
    create(auth: AuthDto, dto: ActivityCreateDto): Promise<MaybeDuplicate<ActivityResponseDto>>;
    delete(auth: AuthDto, id: string): Promise<void>;
}
