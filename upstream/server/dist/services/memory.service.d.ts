import { BulkIdResponseDto, BulkIdsDto } from "../dtos/asset-ids.response.dto.js";
import { AuthDto } from "../dtos/auth.dto.js";
import { MemoryCreateDto, MemoryResponseDto, MemorySearchDto, MemoryUpdateDto } from "../dtos/memory.dto.js";
import { BaseService } from "./base.service.js";
export declare class MemoryService extends BaseService {
    onMemoriesCreate(): Promise<void>;
    private createOnThisDayMemories;
    private createBirthdayMemories;
    private getBirthdayAssets;
    onMemoriesCleanup(): Promise<void>;
    search(auth: AuthDto, dto: MemorySearchDto): Promise<MemoryResponseDto[]>;
    statistics(auth: AuthDto, dto: MemorySearchDto): Promise<{
        total: number;
    }>;
    get(auth: AuthDto, id: string): Promise<MemoryResponseDto>;
    create(auth: AuthDto, dto: MemoryCreateDto): Promise<MemoryResponseDto>;
    update(auth: AuthDto, id: string, dto: MemoryUpdateDto): Promise<MemoryResponseDto>;
    remove(auth: AuthDto, id: string): Promise<void>;
    addAssets(auth: AuthDto, id: string, dto: BulkIdsDto): Promise<BulkIdResponseDto[]>;
    removeAssets(auth: AuthDto, id: string, dto: BulkIdsDto): Promise<BulkIdResponseDto[]>;
    private findOrFail;
}
