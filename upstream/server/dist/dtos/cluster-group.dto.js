import * as openapi from "@nestjs/swagger";
import { createZodDto } from 'nestjs-zod';
import z from 'zod';
import { isoDatetimeToDate } from "../validation.js";
const ClusterGroupRequestCreateSchema = z
    .object({
    userId: z.uuidv4().describe('User to invite into the cluster group'),
})
    .meta({ id: 'ClusterGroupRequestCreateDto' });
const ClusterGroupRequestResponseSchema = z
    .object({
    id: z.uuidv4().describe('Request ID'),
    clusterGroupId: z.uuidv4().describe('Cluster group the user is invited to join'),
    userId: z.uuidv4().describe('User the request was created for'),
    createdAt: isoDatetimeToDate.describe('Creation date'),
})
    .meta({ id: 'ClusterGroupRequestResponseDto' });
export class ClusterGroupRequestCreateDto extends createZodDto(ClusterGroupRequestCreateSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class ClusterGroupRequestResponseDto extends createZodDto(ClusterGroupRequestResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export function mapClusterGroupRequest(request) {
    return {
        id: request.id,
        clusterGroupId: request.clusterGroupId,
        userId: request.userId,
        createdAt: request.createdAt,
    };
}
//# sourceMappingURL=cluster-group.dto.js.map