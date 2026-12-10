var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { trim } from 'lodash-es';
import { InjectKysely } from 'nestjs-kysely';
import { DummyValue, GenerateSql } from "../decorators.js";
import { AssetVisibility } from "../enum.js";
import { asUuid, withExif } from "../utils/database.js";
const escapeLikePattern = (value) => value.replaceAll(/[\\%_]/g, String.raw `\$&`);
let ViewRepository = class ViewRepository {
    db;
    constructor(db) {
        this.db = db;
    }
    async getUniqueOriginalPaths(userId) {
        const results = await this.db
            .selectFrom('asset')
            .select((eb) => eb.fn('substring', ['asset.originalPath', eb.val('^(.*/)[^/]*$')]).as('directoryPath'))
            .distinct()
            .where('ownerId', '=', asUuid(userId))
            .where('visibility', '=', AssetVisibility.Timeline)
            .where('deletedAt', 'is', null)
            .where('fileCreatedAt', 'is not', null)
            .where('fileModifiedAt', 'is not', null)
            .where('localDateTime', 'is not', null)
            .orderBy('directoryPath', 'asc')
            .execute();
        return results.map((row) => row.directoryPath.replaceAll(/\/$/g, ''));
    }
    async getAssetsByOriginalPath(userId, partialPath) {
        const directory = trim(partialPath, '/');
        const prefix = escapeLikePattern(directory ? `/${directory}/` : '/');
        return this.db
            .selectFrom('asset')
            .selectAll('asset')
            .$call(withExif)
            .where('ownerId', '=', asUuid(userId))
            .where('visibility', '=', AssetVisibility.Timeline)
            .where('deletedAt', 'is', null)
            .where('fileCreatedAt', 'is not', null)
            .where('fileModifiedAt', 'is not', null)
            .where('localDateTime', 'is not', null)
            .where('originalPath', 'like', `${prefix}%`)
            .where('originalPath', 'not like', `${prefix}%/%`)
            .orderBy((eb) => eb.fn('regexp_replace', ['asset.originalPath', eb.val('.*/(.+)'), eb.val(String.raw `\1`)]), 'asc')
            .execute();
    }
};
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ViewRepository.prototype, "getUniqueOriginalPaths", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.STRING] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], ViewRepository.prototype, "getAssetsByOriginalPath", null);
ViewRepository = __decorate([
    __param(0, InjectKysely()),
    __metadata("design:paramtypes", [Function])
], ViewRepository);
export { ViewRepository };
//# sourceMappingURL=view-repository.js.map