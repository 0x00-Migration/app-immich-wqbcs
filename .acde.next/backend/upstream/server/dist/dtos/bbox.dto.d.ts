import z from 'zod';
export declare const BBoxSchema: z.ZodObject<{
    west: z.ZodNumber;
    south: z.ZodNumber;
    east: z.ZodNumber;
    north: z.ZodNumber;
}, z.z.core.$strip>;
