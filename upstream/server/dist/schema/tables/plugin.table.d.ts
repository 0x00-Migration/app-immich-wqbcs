import { Timestamp, type Generated } from '@immich/sql-tools';
import { PluginTemplate } from "../../dtos/plugin.dto.js";
export declare class PluginTable {
    id: Generated<string>;
    enabled: Generated<boolean>;
    name: string;
    version: string;
    title: string;
    description: string;
    author: string;
    wasmBytes: Buffer;
    templates: PluginTemplate[];
    sha256hash: Buffer;
    createdAt: Generated<Timestamp>;
    updatedAt: Generated<Timestamp>;
}
