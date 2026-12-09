import { StreamableFile } from '@nestjs/common';
import type { AuthDto } from "../dtos/auth.dto.js";
import { DownloadArchiveDto, DownloadInfoDto, DownloadResponseDto } from "../dtos/download.dto.js";
import { DownloadService } from "../services/download.service.js";
export declare class DownloadController {
    private service;
    constructor(service: DownloadService);
    getDownloadInfo(auth: AuthDto, dto: DownloadInfoDto): Promise<DownloadResponseDto>;
    downloadArchive(auth: AuthDto, dto: DownloadArchiveDto): Promise<StreamableFile>;
}
