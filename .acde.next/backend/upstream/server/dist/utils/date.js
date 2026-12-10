import { DateTime } from 'luxon';
import { isoDateToDate, isoDatetimeToDate } from "../validation.js";
export const asDateTimeString = (x) => {
    return x instanceof Date ? isoDatetimeToDate.encode(x) : x;
};
export const asDateString = (x) => {
    return x instanceof Date ? isoDateToDate.encode(x) : x;
};
export const isLeapDayObserved = ({ year, month, day }) => {
    return month === 2 && day === 28 && !DateTime.local(year).isInLeapYear;
};
export const extractTimeZone = (dateTimeOriginal) => {
    const extractedTimeZone = dateTimeOriginal ? DateTime.fromISO(dateTimeOriginal, { setZone: true }).zone : undefined;
    return extractedTimeZone?.type === 'fixed' ? extractedTimeZone : undefined;
};
export const mergeTimeZone = (dateTimeOriginal, timeZone) => {
    return dateTimeOriginal
        ? DateTime.fromISO(dateTimeOriginal, { zone: 'UTC' }).setZone(timeZone ?? undefined)
        : undefined;
};
export const asLocalTime = (date) => date.setZone('UTC', { keepLocalTime: true }).toJSDate();
//# sourceMappingURL=date.js.map