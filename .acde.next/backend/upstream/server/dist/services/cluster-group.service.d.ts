import { MaybeDuplicate } from "../dtos/activity.dto.js";
import { AuthDto } from "../dtos/auth.dto.js";
import { ClusterGroupRequestCreateDto, ClusterGroupRequestResponseDto } from "../dtos/cluster-group.dto.js";
import { UserResponseDto } from "../dtos/user.dto.js";
import { BaseService } from "./base.service.js";
export declare class ClusterGroupService extends BaseService {
    getRequests(auth: AuthDto): Promise<ClusterGroupRequestResponseDto[]>;
    getRequestsForGroup(auth: AuthDto, clusterGroupId: string): Promise<ClusterGroupRequestResponseDto[]>;
    getUsers(auth: AuthDto, clusterGroupId: string): Promise<UserResponseDto[]>;
    createRequest(auth: AuthDto, clusterGroupId: string, { userId }: ClusterGroupRequestCreateDto): Promise<MaybeDuplicate<ClusterGroupRequestResponseDto>>;
    acceptRequest(auth: AuthDto, id: string): Promise<void>;
    deleteRequest(auth: AuthDto, id: string): Promise<void>;
    regeneratePeople(auth: AuthDto, id: string): Promise<void>;
    leave(auth: AuthDto, clusterGroupId: string): Promise<void>;
}
