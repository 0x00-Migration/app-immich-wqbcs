export interface PaginationOptions {
    take: number;
    skip?: number;
}
export interface PaginationResult<T> {
    items: T[];
    hasNextPage: boolean;
}
export declare function paginationHelper<Entity extends object>(items: Entity[], take: number): PaginationResult<Entity>;
