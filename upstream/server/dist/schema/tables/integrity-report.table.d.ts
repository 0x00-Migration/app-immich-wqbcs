import { Timestamp, type Generated } from '@immich/sql-tools';
import { IntegrityReport } from "../../enum.js";
export declare class IntegrityReportTable {
    id: Generated<string>;
    type: IntegrityReport;
    path: string;
    createdAt: Generated<Timestamp>;
    assetId: string | null;
    fileAssetId: string | null;
}
