import { DateTime } from 'luxon';
import { CalendarHeatmapType } from "../../enum.js";
import { asDateString } from "../../utils/date.js";
export const getCalendarHeatmap = async (userId, dto, repos) => {
    const toDate = DateTime.fromJSDate(dto.to ?? new Date(), { zone: 'utc' }).startOf('day');
    const fromDate = (dto.from ? DateTime.fromJSDate(dto.from, { zone: 'utc' }) : toDate.minus({ weeks: 52 }).plus({ days: 1 })).startOf('day');
    const counts = await repos.asset.getCalendarHeatmap(userId, {
        from: fromDate.toJSDate(),
        to: toDate.plus({ days: 1 }).toJSDate(),
        type: dto.type ?? CalendarHeatmapType.Upload,
    });
    const countsMap = new Map(counts.map((item) => [asDateString(item.date), item.count]));
    const series = [];
    for (let date = fromDate; date <= toDate; date = date.plus({ days: 1 })) {
        const key = date.toISODate();
        series.push({ date: key, count: countsMap.get(key) ?? 0 });
    }
    return {
        from: fromDate.toISODate(),
        to: toDate.toISODate(),
        series,
        totalCount: series.reduce((totalCount, item) => totalCount + item.count, 0),
    };
};
//# sourceMappingURL=user-methods.js.map