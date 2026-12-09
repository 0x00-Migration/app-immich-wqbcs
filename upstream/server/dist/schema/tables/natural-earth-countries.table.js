var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, PrimaryGeneratedColumn, Table } from '@immich/sql-tools';
let NaturalEarthCountriesTable = class NaturalEarthCountriesTable {
    id;
    admin;
    admin_a3;
    type;
    coordinates;
};
__decorate([
    PrimaryGeneratedColumn({ strategy: 'identity' }),
    __metadata("design:type", Object)
], NaturalEarthCountriesTable.prototype, "id", void 0);
__decorate([
    Column({ type: 'character varying', length: 50 }),
    __metadata("design:type", String)
], NaturalEarthCountriesTable.prototype, "admin", void 0);
__decorate([
    Column({ type: 'character varying', length: 3 }),
    __metadata("design:type", String)
], NaturalEarthCountriesTable.prototype, "admin_a3", void 0);
__decorate([
    Column({ type: 'character varying', length: 50 }),
    __metadata("design:type", String)
], NaturalEarthCountriesTable.prototype, "type", void 0);
__decorate([
    Column({ type: 'polygon' }),
    __metadata("design:type", String)
], NaturalEarthCountriesTable.prototype, "coordinates", void 0);
NaturalEarthCountriesTable = __decorate([
    Table({ name: 'naturalearth_countries', primaryConstraintName: 'naturalearth_countries_pkey' })
], NaturalEarthCountriesTable);
export { NaturalEarthCountriesTable };
//# sourceMappingURL=natural-earth-countries.table.js.map