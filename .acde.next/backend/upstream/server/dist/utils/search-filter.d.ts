import { AuthDto } from "../dtos/auth.dto.js";
import { SearchFilter } from "../dtos/search.dto.js";
type IdsFilterField = 'albumIds' | 'personIds' | 'tagIds';
export declare const applyLockedVisibilityPolicy: (auth: AuthDto, filter: SearchFilter) => SearchFilter;
export declare const collectFilterIds: (filter: SearchFilter, field: IdsFilterField) => string[];
export {};
