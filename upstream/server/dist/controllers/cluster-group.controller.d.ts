import type { Response } from 'express';
import type { AuthDto } from "../dtos/auth.dto.js";
import { ClusterGroupRequestCreateDto, ClusterGroupRequestResponseDto } from "../dtos/cluster-group.dto.js";
import { UserResponseDto } from "../dtos/user.dto.js";
import { ClusterGroupService } from "../services/cluster-group.service.js";
import { UUIDParamDto } from "../validation.js";
export declare class ClusterGroupController {
    private service;
    constructor(service: ClusterGroupService);
    getClusterGroupRequests(auth: AuthDto): Promise<ClusterGroupRequestResponseDto[]>;
    acceptClusterGroupRequest(auth: AuthDto, { id }: UUIDParamDto): Promise<void>;
    deleteClusterGroupRequest(auth: AuthDto, { id }: UUIDParamDto): Promise<void>;
    getClusterGroupRequestsForGroup(auth: AuthDto, { id }: UUIDParamDto): Promise<ClusterGroupRequestResponseDto[]>;
    getClusterGroupUsers(auth: AuthDto, { id }: UUIDParamDto): Promise<UserResponseDto[]>;
    createClusterGroupRequest(auth: AuthDto, { id }: UUIDParamDto, dto: ClusterGroupRequestCreateDto, res: Response): Promise<ClusterGroupRequestResponseDto>;
    clusterGroupRegeneratePeople(auth: AuthDto, { id }: UUIDParamDto): Promise<void>;
    leaveClusterGroup(auth: AuthDto, { id }: UUIDParamDto): Promise<void>;
}
