type NumericEnum = Record<string, string | number>;
export declare const asIntegerEnum: (type: NumericEnum) => {
    type: string;
    'x-enum-varnames': string[];
};
export {};
