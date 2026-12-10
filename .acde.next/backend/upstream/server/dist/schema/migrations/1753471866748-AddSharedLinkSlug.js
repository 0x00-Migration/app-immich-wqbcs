import { sql } from 'kysely';
export async function up(db) {
    await sql `ALTER TABLE "shared_link" ADD "slug" character varying;`.execute(db);
    await sql `ALTER TABLE "shared_link" ADD CONSTRAINT "shared_link_slug_uq" UNIQUE ("slug");`.execute(db);
}
export async function down(db) {
    await sql `ALTER TABLE "shared_link" DROP CONSTRAINT "shared_link_slug_uq";`.execute(db);
    await sql `ALTER TABLE "shared_link" DROP COLUMN "slug";`.execute(db);
}
//# sourceMappingURL=1753471866748-AddSharedLinkSlug.js.map