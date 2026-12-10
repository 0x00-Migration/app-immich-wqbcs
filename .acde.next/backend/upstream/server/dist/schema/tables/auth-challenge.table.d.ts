import { type Generated, type Timestamp } from '@immich/sql-tools';
import { AuthChallengeType } from "../../enum.js";
export declare class AuthChallengeTable {
    id: Generated<string>;
    type: AuthChallengeType;
    challenge: string;
    userId: string | null;
    createdAt: Generated<Timestamp>;
    expiresAt: Timestamp;
}
