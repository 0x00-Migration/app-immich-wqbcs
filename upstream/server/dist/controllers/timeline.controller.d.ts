import type { AuthDto } from "../dtos/auth.dto.js";
import { TimeBucketAssetDto, TimeBucketDto } from "../dtos/time-bucket.dto.js";
import { TimelineService } from "../services/timeline.service.js";
export declare class TimelineController {
    private service;
    constructor(service: TimelineService);
    getTimeBuckets(auth: AuthDto, dto: TimeBucketDto): Promise<import("../dtos/time-bucket.dto.js").TimeBucketsResponseDto[]>;
    getTimeBucket(auth: AuthDto, dto: TimeBucketAssetDto): Promise<string>;
}
