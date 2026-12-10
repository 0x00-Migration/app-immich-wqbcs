#!/usr/bin/env node
export declare class SqlLogger {
    queries: string[];
    errors: Array<{
        error: string | Error;
        query: string;
    }>;
    clear(): void;
    logQuery(query: string): void;
    logQueryError(error: string | Error, query: string): void;
}
