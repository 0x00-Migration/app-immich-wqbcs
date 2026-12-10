import { CreateLibraryDto, LibraryResponseDto, LibraryStatsResponseDto, UpdateLibraryDto, ValidateLibraryDto, ValidateLibraryResponseDto } from "../dtos/library.dto.js";
import { LibraryService } from "../services/library.service.js";
import { UUIDParamDto } from "../validation.js";
export declare class LibraryController {
    private service;
    constructor(service: LibraryService);
    getAllLibraries(): Promise<LibraryResponseDto[]>;
    createLibrary(dto: CreateLibraryDto): Promise<LibraryResponseDto>;
    getLibrary({ id }: UUIDParamDto): Promise<LibraryResponseDto>;
    updateLibrary({ id }: UUIDParamDto, dto: UpdateLibraryDto): Promise<LibraryResponseDto>;
    updateLibraryV3({ id }: UUIDParamDto, dto: UpdateLibraryDto): Promise<LibraryResponseDto>;
    deleteLibrary({ id }: UUIDParamDto): Promise<void>;
    validate({ id }: UUIDParamDto, dto: ValidateLibraryDto): Promise<ValidateLibraryResponseDto>;
    getLibraryStatistics({ id }: UUIDParamDto): Promise<LibraryStatsResponseDto>;
    scanLibrary({ id }: UUIDParamDto): Promise<void>;
}
