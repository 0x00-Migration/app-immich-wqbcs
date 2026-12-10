import { sql } from 'kysely';
export async function up(db) {
    await sql `ALTER TABLE "asset_job_status" ADD "ocrAt" timestamp with time zone;`.execute(db);
}
export async function down(db) {
    await sql `ALTER TABLE "asset_job_status" DROP COLUMN "ocrAt";`.execute(db);
}
//# sourceMappingURL=1758705804128-UpsertOcrAssetJobStatus.js.map