import { Selectable } from 'kysely';
import z from 'zod';
import { ClusterGroupRequestTable } from "../schema/tables/cluster-group-request.table.js";
declare const ClusterGroupRequestCreateDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    userId: z.ZodUUID;
}, z.z.core.$strip>, false>;
export declare class ClusterGroupRequestCreateDto extends ClusterGroupRequestCreateDto_base {
}
declare const ClusterGroupRequestResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    id: z.ZodUUID;
    clusterGroupId: z.ZodUUID;
    userId: z.ZodUUID;
    createdAt: z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>;
}, z.z.core.$strip>, false>;
export declare class ClusterGroupRequestResponseDto extends ClusterGroupRequestResponseDto_base {
}
export declare function mapClusterGroupRequest(request: Selectable<ClusterGroupRequestTable>): ClusterGroupRequestResponseDto;
export {};
