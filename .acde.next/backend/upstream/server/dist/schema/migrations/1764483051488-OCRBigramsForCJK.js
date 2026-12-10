import { sql } from 'kysely';
import { tokenizeForSearch } from "../../utils/database.js";
export async function up(db) {
    await sql `truncate ${sql.table('ocr_search')}`.execute(db);
    let lastAssetId;
    while (true) {
        const rows = await db
            .selectFrom('asset_ocr')
            .select(['assetId', sql `string_agg(text, ' ')`.as('text')])
            .$if(lastAssetId !== undefined, (qb) => qb.where('assetId', '>', lastAssetId))
            .groupBy('assetId')
            .orderBy('assetId')
            .limit(5000)
            .execute();
        if (rows.length === 0) {
            break;
        }
        await db
            .insertInto('ocr_search')
            .values(rows.map(({ assetId, text }) => ({ assetId, text: tokenizeForSearch(text).join(' ') })))
            .execute();
        lastAssetId = rows.at(-1).assetId;
    }
}
export async function down() { }
//# sourceMappingURL=1764483051488-OCRBigramsForCJK.js.map