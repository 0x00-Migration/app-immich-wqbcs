import z from 'zod';
export declare const QueueStatisticsSchema: z.ZodObject<{
    active: z.ZodInt;
    completed: z.ZodInt;
    failed: z.ZodInt;
    delayed: z.ZodInt;
    waiting: z.ZodInt;
    paused: z.ZodInt;
}, z.z.core.$strip>;
declare const QueueNameParamDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    name: z.ZodEnum<typeof import("../enum.js").QueueName>;
}, z.z.core.$strip>, false>;
export declare class QueueNameParamDto extends QueueNameParamDto_base {
}
declare const QueueCommandDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    command: z.ZodEnum<typeof import("../enum.js").QueueCommand>;
    force: z.ZodOptional<z.ZodBoolean>;
}, z.z.core.$strip>, false>;
export declare class QueueCommandDto extends QueueCommandDto_base {
}
declare const QueueUpdateDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    isPaused: z.ZodOptional<z.ZodBoolean>;
}, z.z.core.$strip>, false>;
export declare class QueueUpdateDto extends QueueUpdateDto_base {
}
declare const QueueDeleteDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    failed: z.ZodOptional<z.ZodBoolean>;
}, z.z.core.$strip>, false>;
export declare class QueueDeleteDto extends QueueDeleteDto_base {
}
declare const QueueJobSearchDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    status: z.ZodOptional<z.ZodPreprocess<z.ZodArray<z.ZodEnum<typeof import("../enum.js").QueueJobStatus>>>>;
}, z.z.core.$strip>, false>;
export declare class QueueJobSearchDto extends QueueJobSearchDto_base {
}
declare const QueueJobResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    name: z.ZodEnum<typeof import("../enum.js").JobName>;
    data: z.ZodRecord<z.ZodString, z.ZodUnknown>;
    timestamp: z.ZodInt;
}, z.z.core.$strip>, false>;
export declare class QueueJobResponseDto extends QueueJobResponseDto_base {
}
declare const QueueStatisticsDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    active: z.ZodInt;
    completed: z.ZodInt;
    failed: z.ZodInt;
    delayed: z.ZodInt;
    waiting: z.ZodInt;
    paused: z.ZodInt;
}, z.z.core.$strip>, false>;
export declare class QueueStatisticsDto extends QueueStatisticsDto_base {
}
declare const QueueResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    name: z.ZodEnum<typeof import("../enum.js").QueueName>;
    isPaused: z.ZodBoolean;
    statistics: z.ZodObject<{
        active: z.ZodInt;
        completed: z.ZodInt;
        failed: z.ZodInt;
        delayed: z.ZodInt;
        waiting: z.ZodInt;
        paused: z.ZodInt;
    }, z.z.core.$strip>;
}, z.z.core.$strip>, false>;
export declare class QueueResponseDto extends QueueResponseDto_base {
}
export {};
