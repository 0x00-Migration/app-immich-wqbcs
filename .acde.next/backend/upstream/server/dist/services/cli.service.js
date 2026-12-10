var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable } from '@nestjs/common';
import { isAbsolute, join } from 'node:path';
import { SALT_ROUNDS } from "../constants.js";
import { mapUserAdmin } from "../dtos/user.dto.js";
import { MaintenanceAction, SystemMetadataKey } from "../enum.js";
import { BaseService } from "./base.service.js";
import { createMaintenanceLoginUrl, generateMaintenanceSecret } from "../utils/maintenance.js";
import { getExternalDomain } from "../utils/misc.js";
let CliService = class CliService extends BaseService {
    async schemaReport() {
        const allFiles = await this.storageRepository.readdir(join(import.meta.dirname, '../schema/migrations'));
        const files = allFiles.filter((file) => file.endsWith('.js')).map((file) => file.slice(0, -3));
        const rows = await this.databaseRepository.getMigrations();
        const filesSet = new Set(files);
        const rowsSet = new Set(rows.map((item) => item.name));
        const combined = [...filesSet, ...rowsSet].toSorted();
        const migrations = [];
        for (const name of combined) {
            if (filesSet.has(name) && rowsSet.has(name)) {
                migrations.push({ name, status: 'applied' });
                continue;
            }
            if (filesSet.has(name) && !rowsSet.has(name)) {
                migrations.push({ name, status: 'missing' });
                continue;
            }
            if (!filesSet.has(name) && rowsSet.has(name)) {
                migrations.push({ name, status: 'deleted' });
            }
        }
        const drift = await this.databaseRepository.getSchemaDrift();
        return { migrations, drift };
    }
    async listUsers() {
        const users = await this.userRepository.getList({ withDeleted: true });
        return users.map((user) => mapUserAdmin(user));
    }
    async resetAdminPassword(ask) {
        const admin = await this.userRepository.getAdmin();
        if (!admin) {
            throw new Error('Admin account does not exist');
        }
        const { newPassword: providedPassword, invalidateSessions } = await ask(mapUserAdmin(admin));
        const password = providedPassword || this.cryptoRepository.randomBytesAsText(24);
        const hashedPassword = await this.cryptoRepository.hashBcrypt(password, SALT_ROUNDS);
        await this.userRepository.update(admin.id, { password: hashedPassword });
        if (invalidateSessions) {
            await this.sessionRepository.invalidateAll({ userId: admin.id });
        }
        return { admin, password, provided: !!providedPassword };
    }
    async disablePasswordLogin() {
        const config = await this.getConfig({ withCache: false });
        config.passwordLogin.enabled = false;
        await this.updateConfig(config);
    }
    async enablePasswordLogin() {
        const config = await this.getConfig({ withCache: false });
        config.passwordLogin.enabled = true;
        await this.updateConfig(config);
    }
    async disableMaintenanceMode() {
        const currentState = (await this.systemMetadataRepository.get(SystemMetadataKey.MaintenanceMode)) ?? {
            isMaintenanceMode: false,
        };
        if (!currentState.isMaintenanceMode) {
            return {
                alreadyDisabled: true,
            };
        }
        const state = { isMaintenanceMode: false };
        await this.systemMetadataRepository.set(SystemMetadataKey.MaintenanceMode, state);
        await this.appRepository.sendOneShotAppRestart(state);
        return {
            alreadyDisabled: false,
        };
    }
    async enableMaintenanceMode() {
        const { server } = await this.getConfig({ withCache: true });
        const baseUrl = getExternalDomain(server);
        const payload = {
            username: 'cli-admin',
        };
        const state = (await this.systemMetadataRepository.get(SystemMetadataKey.MaintenanceMode)) ?? {
            isMaintenanceMode: false,
        };
        if (state.isMaintenanceMode) {
            return {
                authUrl: await createMaintenanceLoginUrl(baseUrl, payload, state.secret),
                alreadyEnabled: true,
            };
        }
        const secret = generateMaintenanceSecret();
        await this.systemMetadataRepository.set(SystemMetadataKey.MaintenanceMode, {
            isMaintenanceMode: true,
            secret,
            action: {
                action: MaintenanceAction.Start,
            },
        });
        await this.appRepository.sendOneShotAppRestart({
            isMaintenanceMode: true,
        });
        return {
            authUrl: await createMaintenanceLoginUrl(baseUrl, payload, secret),
            alreadyEnabled: false,
        };
    }
    async grantAdminAccess(email) {
        const user = await this.userRepository.getByEmail(email);
        if (!user) {
            throw new Error('User does not exist');
        }
        await this.userRepository.update(user.id, { isAdmin: true });
    }
    async revokeAdminAccess(email) {
        const user = await this.userRepository.getByEmail(email);
        if (!user) {
            throw new Error('User does not exist');
        }
        await this.userRepository.update(user.id, { isAdmin: false });
    }
    async disableOAuthLogin() {
        const config = await this.getConfig({ withCache: false });
        config.oauth.enabled = false;
        await this.updateConfig(config);
    }
    async enableOAuthLogin() {
        const config = await this.getConfig({ withCache: false });
        config.oauth.enabled = true;
        await this.updateConfig(config);
    }
    async getSampleFilePaths() {
        const [assets, people, users] = await Promise.all([
            this.assetRepository.getFileSamples(),
            this.personRepository.getFileSamples(),
            this.userRepository.getFileSamples(),
        ]);
        const paths = Array.from(people, (person) => person.thumbnailPath);
        for (const user of users) {
            paths.push(user.profileImagePath);
        }
        for (const asset of assets) {
            paths.push(asset.path);
        }
        return paths.filter(Boolean);
    }
    async migrateFilePaths({ oldValue, newValue, confirm, }) {
        let sourceFolder = oldValue;
        if (sourceFolder.startsWith('./')) {
            sourceFolder = sourceFolder.slice(2);
        }
        const targetFolder = newValue;
        if (!isAbsolute(targetFolder)) {
            throw new Error('Target media location must be an absolute path');
        }
        if (!(await confirm({ sourceFolder, targetFolder }))) {
            return false;
        }
        await this.databaseRepository.migrateFilePaths(sourceFolder, targetFolder);
        return true;
    }
    cleanup() {
        return this.databaseRepository.shutdown();
    }
};
CliService = __decorate([
    Injectable()
], CliService);
export { CliService };
//# sourceMappingURL=cli.service.js.map