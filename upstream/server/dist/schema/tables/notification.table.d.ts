import { Timestamp, type Generated } from '@immich/sql-tools';
import { NotificationLevel, NotificationType } from "../../enum.js";
export declare class NotificationTable {
    id: Generated<string>;
    createdAt: Generated<Timestamp>;
    updatedAt: Generated<Timestamp>;
    deletedAt: Timestamp | null;
    updateId: Generated<string>;
    userId: string;
    level: Generated<NotificationLevel>;
    type: Generated<NotificationType>;
    data: unknown | null;
    title: string;
    description: string | null;
    readAt: Timestamp | null;
}
