import { BulkIdsDto } from "../dtos/asset-ids.response.dto.js";
import type { AuthDto } from "../dtos/auth.dto.js";
import { TrashResponseDto } from "../dtos/trash.dto.js";
import { TrashService } from "../services/trash.service.js";
export declare class TrashController {
    private service;
    constructor(service: TrashService);
    emptyTrash(auth: AuthDto): Promise<TrashResponseDto>;
    restoreTrash(auth: AuthDto): Promise<TrashResponseDto>;
    restoreAssets(auth: AuthDto, dto: BulkIdsDto): Promise<TrashResponseDto>;
}
