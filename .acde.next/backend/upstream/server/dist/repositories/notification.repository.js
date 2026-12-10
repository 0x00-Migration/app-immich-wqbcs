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
import { DateTime } from 'luxon';
import { InjectKysely } from 'nestjs-kysely';
import { columns } from "../database.js";
import { DummyValue, GenerateSql } from "../decorators.js";
import { NotificationSearchDto } from "../dtos/notification.dto.js";
let NotificationRepository = class NotificationRepository {
    db;
    constructor(db) {
        this.db = db;
    }
    cleanup() {
        return this.db
            .deleteFrom('notification')
            .where((eb) => eb.or([
            eb.and([eb('deletedAt', 'is not', null), eb('deletedAt', '<', DateTime.now().minus({ days: 3 }).toJSDate())]),
            eb.and([
                eb('readAt', '>', DateTime.now().minus({ days: 2 }).toJSDate()),
                eb('createdAt', '<', DateTime.now().minus({ days: 15 }).toJSDate()),
            ]),
            eb.and([
                eb('readAt', '=', null),
                eb('createdAt', '<', DateTime.now().minus({ days: 30 }).toJSDate()),
            ]),
        ]))
            .execute();
    }
    search(userId, dto) {
        return this.db
            .selectFrom('notification')
            .select(columns.notification)
            .where((qb) => qb.and({
            userId,
            id: dto.id,
            level: dto.level,
            type: dto.type,
            readAt: dto.unread ? null : undefined,
        }))
            .where('deletedAt', 'is', null)
            .orderBy('createdAt', 'desc')
            .execute();
    }
    create(notification) {
        return this.db
            .insertInto('notification')
            .values(notification)
            .returning(columns.notification)
            .executeTakeFirstOrThrow();
    }
    get(id) {
        return this.db
            .selectFrom('notification')
            .select(columns.notification)
            .where('id', '=', id)
            .where('deletedAt', 'is not', null)
            .executeTakeFirst();
    }
    update(id, notification) {
        return this.db
            .updateTable('notification')
            .set(notification)
            .where('deletedAt', 'is', null)
            .where('id', '=', id)
            .returning(columns.notification)
            .executeTakeFirstOrThrow();
    }
    async updateAll(ids, notification) {
        await this.db.updateTable('notification').set(notification).where('id', 'in', ids).execute();
    }
    async delete(id) {
        await this.db
            .updateTable('notification')
            .set({ deletedAt: DateTime.now().toJSDate() })
            .where('id', '=', id)
            .execute();
    }
    async deleteAll(ids) {
        await this.db
            .updateTable('notification')
            .set({ deletedAt: DateTime.now().toJSDate() })
            .where('id', 'in', ids)
            .execute();
    }
};
__decorate([
    GenerateSql({ params: [DummyValue.UUID, {}] }, { name: 'unread', params: [DummyValue.UUID, { unread: true }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, NotificationSearchDto]),
    __metadata("design:returntype", void 0)
], NotificationRepository.prototype, "search", null);
NotificationRepository = __decorate([
    __param(0, InjectKysely()),
    __metadata("design:paramtypes", [Function])
], NotificationRepository);
export { NotificationRepository };
//# sourceMappingURL=notification.repository.js.map