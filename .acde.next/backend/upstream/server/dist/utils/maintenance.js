import { SignJWT } from 'jose';
import { randomBytes } from 'node:crypto';
import { join } from 'node:path';
import { StorageCore } from "../cores/storage.core.js";
import { StorageFolder } from "../enum.js";
export async function createMaintenanceLoginUrl(baseUrl, auth, secret) {
    return `${baseUrl}/maintenance?token=${await signMaintenanceJwt(secret, auth)}`;
}
export async function signMaintenanceJwt(secret, data) {
    const alg = 'HS256';
    return await new SignJWT({ ...data })
        .setProtectedHeader({ alg })
        .setIssuedAt()
        .setExpirationTime('4h')
        .sign(new TextEncoder().encode(secret));
}
export function generateMaintenanceSecret() {
    return randomBytes(64).toString('hex');
}
export async function detectPriorInstall(storageRepository) {
    return {
        storage: await Promise.all(Object.values(StorageFolder).map(async (folder) => {
            const path = StorageCore.getBaseFolder(folder);
            const files = await storageRepository.readdir(path);
            const filename = join(StorageCore.getBaseFolder(folder), '.immich');
            let isReadable = false, isWritable = false;
            try {
                await storageRepository.readFile(filename);
                isReadable = true;
                await storageRepository.overwriteFile(filename, Buffer.from(Date.now().toString()));
                isWritable = true;
            }
            catch {
            }
            return {
                folder,
                readable: isReadable,
                writable: isWritable,
                files: files.filter((fn) => fn !== '.immich').length,
            };
        })),
    };
}
//# sourceMappingURL=maintenance.js.map