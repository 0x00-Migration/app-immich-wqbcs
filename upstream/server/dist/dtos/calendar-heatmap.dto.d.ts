import z from 'zod';
import { CalendarHeatmapType } from "../enum.js";
declare const CalendarHeatmapDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    from: z.ZodOptional<z.ZodCodec<z.z.ZodISODate, z.ZodDate>>;
    to: z.ZodOptional<z.ZodCodec<z.z.ZodISODate, z.ZodDate>>;
    type: z.ZodDefault<z.ZodOptional<z.ZodEnum<typeof CalendarHeatmapType>>>;
}, z.z.core.$strip>, false>;
export declare class CalendarHeatmapDto extends CalendarHeatmapDto_base {
}
declare const CalendarHeatmapResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    from: z.ZodString;
    to: z.ZodString;
    series: z.ZodArray<z.ZodObject<{
        date: z.ZodString;
        count: z.ZodInt;
    }, z.z.core.$strip>>;
    totalCount: z.ZodInt;
}, z.z.core.$strip>, false>;
export declare class CalendarHeatmapResponseDto extends CalendarHeatmapResponseDto_base {
}
export {};
