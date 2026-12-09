import { isEqual, isPlainObject } from 'lodash-es';
export function toPlainObject(obj) {
    return isPlainObject(obj) ? obj : structuredClone(obj);
}
export function isEqualObject(value, other) {
    return isEqual(toPlainObject(value), toPlainObject(other));
}
//# sourceMappingURL=object.js.map