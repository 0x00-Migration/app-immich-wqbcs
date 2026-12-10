import { sql } from 'kysely';
export async function up(db) {
    await sql `ALTER TABLE "partners" ADD "createId" uuid NOT NULL DEFAULT immich_uuid_v7();`.execute(db);
    await sql `UPDATE "partners" SET "createId" = immich_uuid_v7("createdAt")`.execute(db);
}
export async function down(db) {
    await sql `ALTER TABLE "partners" DROP COLUMN "createId";`.execute(db);
}
//# sourceMappingURL=1750107668827-PartnerCreateId.js.map