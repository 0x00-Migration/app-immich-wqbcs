export type Task = () => Promise<unknown> | unknown;
export declare class Tasks {
    private tasks;
    push(...tasks: Task[]): void;
    all(): Promise<void>;
}
