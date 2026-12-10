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
var _a, _b;
import { Injectable } from '@nestjs/common';
import { InjectKysely } from 'nestjs-kysely';
import { readFile } from 'node:fs/promises';
import { GenerateSql } from "../decorators.js";
let SystemMetadataRepository = class SystemMetadataRepository {
    db;
    constructor(db) {
        this.db = db;
    }
    async get(key) {
        const metadata = await this.db
            .selectFrom('system_metadata')
            .select('value')
            .where('key', '=', key)
            .executeTakeFirst();
        if (!metadata) {
            return null;
        }
        return metadata.value;
    }
    async set(key, value) {
        await this.db
            .insertInto('system_metadata')
            .values({ key, value })
            .onConflict((oc) => oc.columns(['key']).doUpdateSet({ value }))
            .execute();
    }
    async delete(key) {
        await this.db.deleteFrom('system_metadata').where('key', '=', key).execute();
    }
    readFile(filename) {
        return readFile(filename, { encoding: 'utf8' });
    }
};
__decorate([
    GenerateSql({ params: ['metadata_key'] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_a = typeof T !== "undefined" && T) === "function" ? _a : Object]),
    __metadata("design:returntype", Promise)
], SystemMetadataRepository.prototype, "get", null);
__decorate([
    GenerateSql({ params: ['metadata_key'] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof T !== "undefined" && T) === "function" ? _b : Object]),
    __metadata("design:returntype", Promise)
], SystemMetadataRepository.prototype, "delete", null);
SystemMetadataRepository = __decorate([
    Injectable(),
    __param(0, InjectKysely()),
    __metadata("design:paramtypes", [Function])
], SystemMetadataRepository);
export { SystemMetadataRepository };
//# sourceMappingURL=system-metadata.repository.js.map