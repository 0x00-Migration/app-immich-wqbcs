import { JobName, JobStatus } from "../enum.js";
import { BaseService } from "./base.service.js";
import type { JobOf } from "../types.js";
export declare class StorageService extends BaseService {
    private detectMediaLocation;
    onBootstrap(): Promise<void>;
    handleDeleteFiles(job: JobOf<JobName.FileDelete>): Promise<JobStatus>;
    private verifyReadAccess;
    private createMountFile;
    private verifyWriteAccess;
    private getMountFilePaths;
}
