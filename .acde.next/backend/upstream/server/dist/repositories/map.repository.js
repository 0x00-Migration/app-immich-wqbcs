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
var MapRepository_1;
import { Injectable } from '@nestjs/common';
import { Kysely, sql } from 'kysely';
import { InjectKysely } from 'nestjs-kysely';
import { createReadStream, existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import readLine from 'node:readline';
import { citiesFile, reverseGeocodeMaxDistance } from "../constants.js";
import { DummyValue, GenerateSql } from "../decorators.js";
import { AssetVisibility, SystemMetadataKey } from "../enum.js";
import { ConfigRepository } from "./config.repository.js";
import { LoggingRepository } from "./logging.repository.js";
import { SystemMetadataRepository } from "./system-metadata.repository.js";
let MapRepository = MapRepository_1 = class MapRepository {
    configRepository;
    metadataRepository;
    logger;
    db;
    countryNames;
    constructor(configRepository, metadataRepository, logger, db) {
        this.configRepository = configRepository;
        this.metadataRepository = metadataRepository;
        this.logger = logger;
        this.db = db;
        this.logger.setContext(MapRepository_1.name);
    }
    async init() {
        this.logger.log('Initializing metadata repository');
        const { resourcePaths } = this.configRepository.getEnv();
        const geodataDate = await readFile(resourcePaths.geodata.dateFile, 'utf8');
        const geocodingMetadata = await this.metadataRepository.get(SystemMetadataKey.ReverseGeocodingState);
        if (geocodingMetadata?.lastUpdate === geodataDate) {
            return;
        }
        await Promise.all([this.importGeodata(), this.importNaturalEarthCountries()]);
        await this.metadataRepository.set(SystemMetadataKey.ReverseGeocodingState, {
            lastUpdate: geodataDate,
            lastImportFileName: citiesFile,
        });
        this.logger.log('Geodata import completed');
    }
    getAlbumMapMarkers(albumId) {
        return this.mapMarkersQuery()
            .innerJoin('album_asset', 'asset.id', 'album_asset.assetId')
            .where('album_asset.albumId', '=', albumId)
            .execute();
    }
    getMapMarkers(authUserId, ownerIds, albumIds, { isArchived, isFavorite, fileCreatedAfter, fileCreatedBefore } = {}) {
        return this.mapMarkersQuery()
            .$if(isArchived === true, (qb) => qb.where((eb) => eb.or([
            eb('asset.visibility', '=', AssetVisibility.Timeline),
            eb.and([eb('asset.ownerId', '=', authUserId), eb('asset.visibility', '=', AssetVisibility.Archive)]),
        ])))
            .$if(isArchived === false || isArchived === undefined, (qb) => qb.where('asset.visibility', '=', AssetVisibility.Timeline))
            .$if(isFavorite !== undefined, (q) => q.where('isFavorite', '=', isFavorite))
            .$if(fileCreatedAfter !== undefined, (q) => q.where('fileCreatedAt', '>=', fileCreatedAfter))
            .$if(fileCreatedBefore !== undefined, (q) => q.where('fileCreatedAt', '<=', fileCreatedBefore))
            .where((eb) => {
            const expression = [];
            if (ownerIds.length > 0) {
                expression.push(eb('ownerId', 'in', ownerIds));
            }
            if (albumIds.length > 0) {
                expression.push(eb.exists((eb) => eb
                    .selectFrom('album_asset')
                    .whereRef('asset.id', '=', 'album_asset.assetId')
                    .where('album_asset.albumId', 'in', albumIds)));
            }
            return eb.or(expression);
        })
            .execute();
    }
    mapMarkersQuery() {
        return this.db
            .selectFrom('asset')
            .innerJoin('asset_exif', (builder) => builder
            .onRef('asset.id', '=', 'asset_exif.assetId')
            .on('asset_exif.latitude', 'is not', null)
            .on('asset_exif.longitude', 'is not', null))
            .where('asset.deletedAt', 'is', null)
            .orderBy('fileCreatedAt', 'desc')
            .select([
            'id',
            'asset_exif.latitude as lat',
            'asset_exif.longitude as lon',
            'asset_exif.city',
            'asset_exif.state',
            'asset_exif.country',
        ])
            .$narrowType();
    }
    async reverseGeocode(point) {
        this.logger.debug(`Request: ${point.latitude},${point.longitude}`);
        const countryNames = await this.loadCountryNames();
        const response = await this.db
            .selectFrom('geodata_places')
            .selectAll()
            .where(sql `earth_box(ll_to_earth_public(${point.latitude}, ${point.longitude}), ${reverseGeocodeMaxDistance})`, '@>', sql `ll_to_earth_public(latitude, longitude)`)
            .orderBy(sql `(earth_distance(ll_to_earth_public(${point.latitude}, ${point.longitude}), ll_to_earth_public(latitude, longitude)))`)
            .limit(1)
            .executeTakeFirst();
        if (response) {
            this.logger.verboseFn(() => `Raw: ${JSON.stringify(response, null, 2)}`);
            const { countryCode, name: city, admin1Name } = response;
            const country = countryNames.byAlpha2.get(countryCode) ?? null;
            const state = admin1Name;
            return { country, state, city };
        }
        this.logger.log(`Empty response from database for city reverse geocoding lat: ${point.latitude}, lon: ${point.longitude}. Likely cause: no nearby large populated place (500+ within ${reverseGeocodeMaxDistance / 1000}km). Falling back to country boundaries.`);
        const ne_response = await this.db
            .selectFrom('naturalearth_countries')
            .selectAll()
            .where('coordinates', '@>', sql `point(${point.longitude}, ${point.latitude})`)
            .limit(1)
            .executeTakeFirst();
        if (!ne_response) {
            this.logger.log(`Empty response from database for natural earth country reverse geocoding lat: ${point.latitude}, lon: ${point.longitude}`);
            return { country: null, state: null, city: null };
        }
        this.logger.verboseFn(() => `Raw: ${JSON.stringify(ne_response, ['id', 'admin', 'admin_a3', 'type'], 2)}`);
        const { admin_a3 } = ne_response;
        const country = countryNames.byAlpha3.get(admin_a3) ?? null;
        const state = null;
        const city = null;
        return { country, state, city };
    }
    async loadCountryNames() {
        this.countryNames ??= this.readCountryNames();
        try {
            return await this.countryNames;
        }
        catch (error) {
            this.countryNames = undefined;
            throw error;
        }
    }
    async readCountryNames() {
        const byAlpha2 = new Map();
        const byAlpha3 = new Map();
        const { resourcePaths } = this.configRepository.getEnv();
        const filePath = resourcePaths.geodata.countryInfo;
        if (!existsSync(filePath)) {
            throw new Error(`Geodata file ${filePath} not found`);
        }
        const lineReader = readLine.createInterface({ input: createReadStream(filePath) });
        for await (const line of lineReader) {
            if (line.startsWith('#')) {
                continue;
            }
            const fields = line.split('\t', 5);
            const alpha2 = fields[0];
            const alpha3 = fields[1];
            const name = fields[4]?.trim();
            if (!name) {
                continue;
            }
            if (alpha2) {
                byAlpha2.set(alpha2, name);
            }
            if (alpha3) {
                byAlpha3.set(alpha3, name);
            }
        }
        this.logger.log(`Loaded ${byAlpha2.size} country names from ${filePath}`);
        return { byAlpha2, byAlpha3 };
    }
    async importNaturalEarthCountries() {
        const { resourcePaths } = this.configRepository.getEnv();
        const geoJSONData = JSON.parse(await readFile(resourcePaths.geodata.naturalEarthCountriesPath, 'utf8'));
        if (geoJSONData.type !== 'FeatureCollection' || !Array.isArray(geoJSONData.features)) {
            this.logger.fatal('Invalid GeoJSON FeatureCollection');
            return;
        }
        const entities = [];
        for (const feature of geoJSONData.features) {
            for (const entry of feature.geometry.coordinates) {
                const coordinates = feature.geometry.type === 'MultiPolygon' ? entry[0] : entry;
                const featureRecord = {
                    admin: feature.properties.ADMIN,
                    admin_a3: feature.properties.ADM0_A3,
                    type: feature.properties.TYPE,
                    coordinates: `(${coordinates.map((point) => `(${point[0]},${point[1]})`).join(', ')})`,
                };
                entities.push(featureRecord);
                if (feature.geometry.type === 'Polygon') {
                    break;
                }
            }
        }
        await this.db.transaction().execute(async (manager) => {
            await sql `CREATE TABLE naturalearth_countries_tmp
                (
                  LIKE naturalearth_countries INCLUDING ALL EXCLUDING INDEXES
                )`.execute(manager);
            await manager.schema.dropTable('naturalearth_countries').execute();
            await manager.schema.alterTable('naturalearth_countries_tmp').renameTo('naturalearth_countries').execute();
        });
        await this.db.insertInto('naturalearth_countries').values(entities).execute();
        await sql `ALTER TABLE naturalearth_countries ADD PRIMARY KEY (id) WITH (FILLFACTOR = 100)`.execute(this.db);
    }
    async importGeodata() {
        const { resourcePaths } = this.configRepository.getEnv();
        const [admin1, admin2] = await Promise.all([
            this.loadAdmin(resourcePaths.geodata.admin1),
            this.loadAdmin(resourcePaths.geodata.admin2),
        ]);
        await this.db.schema.dropTable('geodata_places_tmp').ifExists().execute();
        await this.db.transaction().execute(async (manager) => {
            await sql `CREATE TABLE geodata_places_tmp
                (
                  LIKE geodata_places INCLUDING ALL EXCLUDING INDEXES
                )`.execute(manager);
            await manager.schema.dropTable('geodata_places').execute();
            await manager.schema.alterTable('geodata_places_tmp').renameTo('geodata_places').execute();
        });
        await this.db.schema
            .createIndex('IDX_geodata_gist_earthcoord')
            .on('geodata_places')
            .using('gist')
            .expression(sql `ll_to_earth_public(latitude, longitude)`)
            .execute();
        await this.loadCities500(admin1, admin2);
        await this.createGeodataIndices();
    }
    async loadCities500(admin1Map, admin2Map) {
        const { resourcePaths } = this.configRepository.getEnv();
        const cities500 = resourcePaths.geodata.cities500;
        if (!existsSync(cities500)) {
            throw new Error(`Geodata file ${cities500} not found`);
        }
        this.logger.log(`Starting geodata import`);
        const startTime = performance.now();
        const input = createReadStream(cities500, { highWaterMark: 512 * 1024 * 1024 });
        let bufferGeodata = [];
        const lineReader = readLine.createInterface({ input });
        let count = 0;
        let futures = [];
        for await (const line of lineReader) {
            const lineSplit = line.split('\t');
            if ((lineSplit[7] === 'PPLX' && lineSplit[8] !== 'AU') || lineSplit[7] === 'PPLH') {
                continue;
            }
            const geoData = {
                id: Number.parseInt(lineSplit[0]),
                name: lineSplit[1],
                alternateNames: lineSplit[3],
                latitude: Number(lineSplit[4]),
                longitude: Number(lineSplit[5]),
                countryCode: lineSplit[8],
                admin1Code: lineSplit[10],
                admin2Code: lineSplit[11],
                modificationDate: lineSplit[18],
                admin1Name: admin1Map.get(`${lineSplit[8]}.${lineSplit[10]}`) ?? null,
                admin2Name: admin2Map.get(`${lineSplit[8]}.${lineSplit[10]}.${lineSplit[11]}`) ?? null,
            };
            bufferGeodata.push(geoData);
            if (bufferGeodata.length >= 5000) {
                const curLength = bufferGeodata.length;
                futures.push(this.db
                    .insertInto('geodata_places')
                    .values(bufferGeodata)
                    .execute()
                    .then(() => {
                    count += curLength;
                    if (count % 10_000 === 0) {
                        this.logger.log(`${count} geodata records imported`);
                    }
                }));
                bufferGeodata = [];
                if (futures.length >= 9) {
                    await Promise.all(futures);
                    futures = [];
                }
            }
        }
        if (bufferGeodata.length > 0) {
            await this.db.insertInto('geodata_places').values(bufferGeodata).execute();
            count += bufferGeodata.length;
        }
        await Promise.all(futures);
        const duration = performance.now() - startTime;
        const seconds = duration / 1000;
        const recordsPerSecond = Math.round(count / seconds);
        this.logger.log(`Successfully imported ${count} geodata records in ${seconds.toFixed(2)}s (${recordsPerSecond} records/second)`);
    }
    async loadAdmin(filePath) {
        if (!existsSync(filePath)) {
            this.logger.error(`Geodata file ${filePath} not found`);
            throw new Error(`Geodata file ${filePath} not found`);
        }
        const input = createReadStream(filePath, { highWaterMark: 512 * 1024 * 1024 });
        const lineReader = readLine.createInterface({ input });
        const adminMap = new Map();
        for await (const line of lineReader) {
            const lineSplit = line.split('\t');
            adminMap.set(lineSplit[0], lineSplit[1]);
        }
        return adminMap;
    }
    createGeodataIndices() {
        return Promise.all([
            sql `ALTER TABLE geodata_places ADD PRIMARY KEY (id) WITH (FILLFACTOR = 100)`.execute(this.db),
            this.db.schema
                .createIndex(`idx_geodata_places_alternate_names`)
                .on('geodata_places')
                .using('gin (f_unaccent("alternateNames") gin_trgm_ops)')
                .execute(),
            this.db.schema
                .createIndex(`idx_geodata_places_name`)
                .on('geodata_places')
                .using('gin (f_unaccent(name) gin_trgm_ops)')
                .execute(),
            this.db.schema
                .createIndex(`idx_geodata_places_admin1_name`)
                .on('geodata_places')
                .using('gin (f_unaccent("admin1Name") gin_trgm_ops)')
                .execute(),
            this.db.schema
                .createIndex(`idx_geodata_places_admin2_name`)
                .on('geodata_places')
                .using('gin (f_unaccent("admin2Name") gin_trgm_ops)')
                .execute(),
        ]);
    }
};
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MapRepository.prototype, "getAlbumMapMarkers", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, [DummyValue.UUID], [DummyValue.UUID]] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Array, Array, Object]),
    __metadata("design:returntype", void 0)
], MapRepository.prototype, "getMapMarkers", null);
MapRepository = MapRepository_1 = __decorate([
    Injectable(),
    __param(3, InjectKysely()),
    __metadata("design:paramtypes", [ConfigRepository,
        SystemMetadataRepository,
        LoggingRepository,
        Kysely])
], MapRepository);
export { MapRepository };
//# sourceMappingURL=map.repository.js.map