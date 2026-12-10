import { CanActivate, ExecutionContext, applyDecorators } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { AuthDto } from "../dtos/auth.dto.js";
import { Permission } from "../enum.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
import { AuthService } from "../services/auth.service.js";
type AdminRoute = {
    admin?: true;
};
type SharedLinkRoute = {
    sharedLink?: true;
};
type AuthorizedRoute = {
    permission?: Permission | false;
    public?: never;
    setup?: never;
} & (AdminRoute | SharedLinkRoute);
type PublicRoute = {
    public: true;
    setup?: true;
    permission?: never;
    admin?: never;
    sharedLink?: never;
};
export type AuthenticatedOptions = AuthorizedRoute | PublicRoute;
type ReflectorTarget = Parameters<Reflector['get']>[1];
export declare const getAuthenticatedOptions: (reflector: Reflector, targets: ReflectorTarget[]) => {
    permission?: Permission | false;
    public: boolean;
    setup: boolean;
    admin: boolean;
    sharedLink: boolean;
} | {
    permission?: Permission | false;
    public: boolean;
    setup: boolean;
    sharedLink: boolean;
    admin: boolean;
} | {
    public: true;
    setup: boolean;
    permission?: never;
    admin: boolean;
    sharedLink: boolean;
} | undefined;
export declare const Authenticated: (options?: AuthenticatedOptions) => ReturnType<typeof applyDecorators>;
export declare const Auth: (...dataOrPipes: any[]) => ParameterDecorator;
export declare const FileResponse: () => MethodDecorator & ClassDecorator;
export declare const GetLoginDetails: (...dataOrPipes: any[]) => ParameterDecorator;
export interface AuthRequest extends Request {
    user?: AuthDto;
}
export interface AuthenticatedRequest extends Request {
    user: AuthDto;
}
export declare class AuthGuard implements CanActivate {
    private logger;
    private reflector;
    private authService;
    constructor(logger: LoggingRepository, reflector: Reflector, authService: AuthService);
    canActivate(context: ExecutionContext): Promise<boolean>;
}
export {};
