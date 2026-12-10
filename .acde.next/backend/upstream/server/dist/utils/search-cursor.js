import { BadRequestException } from '@nestjs/common';
import z from 'zod';
const SearchCursorPayloadSchema = z.object({
    offset: z.int().min(0),
});
export const encodeSearchCursor = (offset) => Buffer.from(JSON.stringify({ offset })).toString('base64url');
export const decodeSearchCursor = (cursor) => {
    if (cursor === undefined) {
        return { offset: 0 };
    }
    try {
        return SearchCursorPayloadSchema.parse(JSON.parse(Buffer.from(cursor, 'base64url').toString('utf8')));
    }
    catch {
        throw new BadRequestException('Invalid cursor');
    }
};
//# sourceMappingURL=search-cursor.js.map