import type { NextFunction, Response } from 'express';
import type { AuthDto } from "../dtos/auth.dto.js";
import { IntegrityGetReportDto, IntegrityReportResponseDto, IntegrityReportSummaryResponseDto, IntegrityReportTypeParamDto } from "../dtos/integrity.dto.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
import { IntegrityService } from "../services/integrity.service.js";
import { UUIDv7ParamDto } from "../validation.js";
export declare class IntegrityAdminController {
    private logger;
    private service;
    constructor(logger: LoggingRepository, service: IntegrityService);
    getIntegrityReportSummary(): Promise<IntegrityReportSummaryResponseDto>;
    getIntegrityReport(dto: IntegrityGetReportDto): Promise<IntegrityReportResponseDto>;
    getIntegrityReportFile({ id }: UUIDv7ParamDto, res: Response, next: NextFunction): Promise<void>;
    deleteIntegrityReport(auth: AuthDto, { id }: UUIDv7ParamDto): Promise<void>;
    getIntegrityReportCsv({ type }: IntegrityReportTypeParamDto, res: Response): void;
}
