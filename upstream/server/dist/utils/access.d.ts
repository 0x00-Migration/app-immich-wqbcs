import { AuthDto } from "../dtos/auth.dto.js";
import { Permission } from "../enum.js";
import { AccessRepository } from "../repositories/access.repository.js";
import { PersonId } from "../repositories/person.repository.js";
export type GrantedRequest = {
    requested: Permission[];
    current: Permission[];
};
export declare const isGranted: ({ requested, current }: GrantedRequest) => boolean;
export declare const areSetsEqual: <T>(setA: Set<T>, setB: Set<T>) => boolean;
export type AccessRequest = {
    auth: AuthDto;
    permission: Permission;
    ids: Set<string> | string[];
};
export type AccessPersonRequest = {
    auth: AuthDto;
    permission: Permission;
    ids: Set<PersonId> | PersonId[];
};
export declare const requireUploadAccess: (auth: AuthDto | null) => AuthDto;
export declare const requireAccess: (access: AccessRepository, request: AccessRequest) => Promise<void>;
export declare const requirePersonAccess: (access: AccessRepository, request: AccessPersonRequest) => Promise<void>;
export declare const checkPersonAccess: (access: AccessRepository, { ids, auth, permission }: AccessPersonRequest) => Promise<Set<PersonId>>;
export declare const checkAccess: (access: AccessRepository, { ids, auth, permission }: AccessRequest) => Promise<Set<string>>;
export declare const requireElevatedPermission: (auth: AuthDto) => void;
