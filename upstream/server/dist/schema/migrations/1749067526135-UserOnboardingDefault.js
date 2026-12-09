import { sql } from 'kysely';
import { UserMetadataKey } from "../../enum.js";
export async function up(db) {
    await sql `INSERT INTO user_metadata SELECT id, ${UserMetadataKey.Onboarding}, '{"isOnboarded": true}' FROM users
    ON CONFLICT ("userId", key) DO NOTHING
  `.execute(db);
}
export async function down(db) {
    await sql `DELETE FROM user_metadata WHERE key = ${UserMetadataKey.Onboarding}`.execute(db);
}
//# sourceMappingURL=1749067526135-UserOnboardingDefault.js.map