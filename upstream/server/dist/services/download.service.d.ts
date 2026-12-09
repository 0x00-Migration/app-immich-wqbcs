import { AuthDto } from "../dtos/auth.dto.js";
import { DownloadArchiveDto, DownloadInfoDto, DownloadResponseDto } from "../dtos/download.dto.js";
import { ImmichReadStream } from "../repositories/storage.repository.js";
import { BaseService } from "./base.service.js";
export declare class DownloadService extends BaseService {
    getDownloadInfo(auth: AuthDto, dto: DownloadInfoDto): Promise<DownloadResponseDto>;
    downloadArchive(auth: AuthDto, dto: DownloadArchiveDto): Promise<ImmichReadStream>;
}
