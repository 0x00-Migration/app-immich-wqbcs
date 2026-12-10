import { StorageCore } from "../cores/storage.core.js";
import { SystemConfig } from "../dtos/config.dto.js";
import { CryptoRepository } from "../repositories/crypto.repository.js";
import { MediaRepository } from "../repositories/media.repository.js";
type Repos = {
    media: MediaRepository;
    crypto: CryptoRepository;
    storageCore: StorageCore;
};
export declare const generateProfileImage: ({ media, crypto, storageCore }: Repos, { image }: SystemConfig, userId: string, input: string | Buffer) => Promise<string>;
export {};
