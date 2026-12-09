var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { FileValidator, Injectable } from '@nestjs/common';
import { DateTime } from 'luxon';
import { createZodDto } from 'nestjs-zod';
import sanitize from 'sanitize-filename';
import validator from 'validator';
import z from 'zod';
function isIPOrRange(value, options) {
    const { requireCIDR = true } = options ?? {};
    if (validator.isIPRange(value)) {
        return true;
    }
    return !requireCIDR && validator.isIP(value);
}
export function IsIPRange(options) {
    return z
        .array(z.string())
        .refine((arr) => arr.every((item) => isIPOrRange(item, options)), 'Must be an ip address or ip address range');
}
export function nonEmptyPartial(shape) {
    return z
        .object(shape)
        .partial()
        .refine((data) => Object.values(data).some((value) => value !== undefined), {
        message: `At least one of the following fields is required: ${Object.keys(shape).join(', ')}`,
    });
}
export function IsNotSiblingOf(_schema, property, siblings) {
    const message = `${property} cannot exist alongside ${siblings.join(' or ')}`;
    return z.custom().refine((data) => {
        if (data[property] === undefined) {
            return true;
        }
        return siblings.every((sibling) => data[sibling] === undefined);
    }, { message });
}
let FileNotEmptyValidator = class FileNotEmptyValidator extends FileValidator {
    requiredFields;
    constructor(requiredFields) {
        super({});
        this.requiredFields = requiredFields;
        this.requiredFields = requiredFields;
    }
    isValid(files) {
        if (!files) {
            return false;
        }
        return this.requiredFields.every((field) => files[field]);
    }
    buildErrorMessage() {
        return `Field(s) ${this.requiredFields.join(', ')} should not be empty`;
    }
};
FileNotEmptyValidator = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [Array])
], FileNotEmptyValidator);
export { FileNotEmptyValidator };
const UUIDParamSchema = z.object({
    id: z.uuidv4(),
});
export class UUIDParamDto extends createZodDto(UUIDParamSchema) {
}
const UUIDv7ParamSchema = z.object({
    id: z.uuidv7(),
});
export class UUIDv7ParamDto extends createZodDto(UUIDv7ParamSchema) {
}
const UUIDAssetIDParamSchema = z.object({
    id: z.uuidv4(),
    assetId: z.uuidv4(),
});
export class UUIDAssetIDParamDto extends createZodDto(UUIDAssetIDParamSchema) {
}
const FilenameParamSchema = z.object({
    filename: z.string().regex(/^[a-zA-Z0-9_\-.]+$/, {
        error: 'Filename contains invalid characters',
    }),
});
export class FilenameParamDto extends createZodDto(FilenameParamSchema) {
}
const unicodeEmail = /^[\p{L}\p{M}\p{N}.!#$%&'*+/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u;
export const toEmail = z
    .email({
    pattern: unicodeEmail,
    error: (iss) => `Invalid input: expected email, received ${typeof iss.input}`,
})
    .transform((val) => val.toLowerCase());
export const isoDatetimeToDate = z
    .codec(z.iso.datetime({
    error: (iss) => `Invalid input: expected ISO 8601 datetime string, received ${typeof iss.input}`,
    offset: true,
}), z.date(), {
    decode: (isoString) => new Date(isoString),
    encode: (date) => date.toISOString(),
})
    .meta({ example: '2024-01-01T00:00:00.000Z' });
export const isoDateToDate = z
    .codec(z.iso.date({
    error: (iss) => `Invalid input: expected ISO date string (YYYY-MM-DD), received ${typeof iss.input}`,
}), z.date(), {
    decode: (isoString) => new Date(isoString),
    encode: (date) => DateTime.fromJSDate(date, { zone: 'utc' }).toFormat('yyyy-MM-dd'),
})
    .meta({ example: '2024-01-01' });
export const latitudeSchema = z.number().meta({ format: 'double' }).min(-90).max(90);
export const longitudeSchema = z.number().meta({ format: 'double' }).min(-180).max(180);
export const stringToBool = z
    .stringbool({ truthy: ['true'], falsy: ['false'], case: 'sensitive' })
    .meta({ type: 'boolean' });
export const JsonParsed = z.transform((val, ctx) => {
    if (typeof val === 'string') {
        try {
            return JSON.parse(val);
        }
        catch {
            ctx.issues.push({
                code: 'custom',
                message: `Invalid input: expected JSON string, received ${typeof val}`,
                input: val,
            });
            return z.NEVER;
        }
    }
    return val;
});
const hexColorRegex = /^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/;
export const hexColor = z
    .string()
    .regex(hexColorRegex)
    .transform((val) => (val.startsWith('#') ? val : `#${val}`));
export const sanitizeFilename = z.string().transform((val) => sanitize(val));
export const uniqueIds = z.array(z.uuid()).refine((ids) => ids.length === new Set(ids).size, 'Items must be unique');
export const queryParamArray = (schema) => z.preprocess((value) => (typeof value === 'string' ? value.split(',') : value), z.array(schema));
//# sourceMappingURL=validation.js.map