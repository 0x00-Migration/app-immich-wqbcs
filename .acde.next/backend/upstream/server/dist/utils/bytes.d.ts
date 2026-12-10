export declare const HumanReadableSize: {
    KiB: number;
    MiB: number;
    GiB: number;
    TiB: number;
    PiB: number;
};
export declare function asHumanReadable(bytes: number, precision?: number): string;
export declare const hexOrBufferToBase64: (encoded: string | Buffer) => string;
