import z from 'zod';
declare const JobCreateDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    name: z.ZodEnum<typeof import("../enum.js").ManualJobName>;
}, z.z.core.$strip>, false>;
export declare class JobCreateDto extends JobCreateDto_base {
}
export {};
