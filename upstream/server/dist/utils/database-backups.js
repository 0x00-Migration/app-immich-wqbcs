export function isValidDatabaseBackupName(filename) {
    return filename.match(/^[\d\w-.]+\.sql(?:\.gz)?$/);
}
export function isValidDatabaseRoutineBackupName(filename) {
    const oldBackupStyle = filename.match(/^immich-db-backup-\d+\.sql\.gz$/);
    const newBackupStyle = filename.match(/^immich-db-backup-\d{8}T\d{6}-v.*-pg.*\.sql\.gz$/);
    return oldBackupStyle || newBackupStyle;
}
export function isFailedDatabaseBackupName(filename) {
    return filename.match(/^immich-db-backup-.*\.sql\.gz\.tmp$/);
}
export function findDatabaseBackupVersion(filename) {
    return /-v(.*)-/.exec(filename)?.[1];
}
export class UnsupportedPostgresError extends Error {
    constructor(databaseVersion) {
        super(`Unsupported PostgreSQL version: ${databaseVersion}`);
    }
}
//# sourceMappingURL=database-backups.js.map