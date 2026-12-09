import { Tag } from "../database.js";
import { TagRepository } from "../repositories/tag.repository.js";
type UpsertRequest = {
    userId: string;
    tags: string[];
};
export declare const upsertTags: (repository: TagRepository, { userId, tags }: UpsertRequest) => Promise<Tag[]>;
export {};
