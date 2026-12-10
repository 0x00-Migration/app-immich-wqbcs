import { AppRestartEvent } from "./event.repository.js";
export declare class AppRepository {
    private closeFn?;
    exitApp(): void;
    setCloseFn(fn: () => Promise<void>): void;
    sendOneShotAppRestart(state: AppRestartEvent): Promise<void>;
}
