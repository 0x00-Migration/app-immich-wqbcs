import { sql } from 'kysely';
export async function up(db) {
    await sql `ALTER TABLE "person_user" ADD CONSTRAINT "person_user_sharedBy_sharedWith_chk" CHECK ("sharedById" != "sharedWithId");`.execute(db);
}
export async function down(db) {
    await sql `ALTER TABLE "person_user" DROP CONSTRAINT "person_user_sharedBy_sharedWith_chk";`.execute(db);
}
//# sourceMappingURL=1790693088454-AddPersonUserTableSharedBySharedWithConstraint.js.map