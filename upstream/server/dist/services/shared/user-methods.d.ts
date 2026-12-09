import { CalendarHeatmapDto } from "../../dtos/calendar-heatmap.dto.js";
import { AssetRepository } from "../../repositories/asset.repository.js";
export declare const getCalendarHeatmap: (userId: string, dto: CalendarHeatmapDto, repos: {
    asset: AssetRepository;
}) => Promise<{
    from: string;
    to: string;
    series: {
        date: string;
        count: number;
    }[];
    totalCount: number;
}>;
