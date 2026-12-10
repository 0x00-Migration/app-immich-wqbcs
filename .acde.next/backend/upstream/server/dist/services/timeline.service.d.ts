import { AuthDto } from "../dtos/auth.dto.js";
import { TimeBucketAssetDto, TimeBucketDto, TimeBucketsResponseDto } from "../dtos/time-bucket.dto.js";
import { BaseService } from "./base.service.js";
export declare class TimelineService extends BaseService {
    getTimeBuckets(auth: AuthDto, dto: TimeBucketDto): Promise<TimeBucketsResponseDto[]>;
    getTimeBucket(auth: AuthDto, dto: TimeBucketAssetDto): Promise<string>;
    private buildTimeBucketOptions;
    private timeBucketChecks;
}
