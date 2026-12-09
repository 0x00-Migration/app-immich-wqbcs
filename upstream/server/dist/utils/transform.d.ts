import { Matrix } from 'transformation-matrix';
import { AssetEditActionItem } from "../dtos/editing.dto.js";
import { AssetOcrResponseDto } from "../dtos/ocr.dto.js";
import type { ImageDimensions } from "../types.js";
export declare const getOutputDimensions: (edits: AssetEditActionItem[], startingDimensions: ImageDimensions) => ImageDimensions;
export declare const createAffineMatrix: (edits: AssetEditActionItem[], scalingParameters?: {
    pointSpace: ImageDimensions;
    targetSpace: ImageDimensions;
}) => Matrix;
export type Point = {
    x: number;
    y: number;
};
type TransformState = {
    points: Point[];
    currentWidth: number;
    currentHeight: number;
};
export declare const transformPoints: (points: Point[], edits: AssetEditActionItem[], startingDimensions: ImageDimensions, { inverse }?: {
    inverse?: boolean | undefined;
}) => TransformState;
type FaceBoundingBox = {
    boundingBoxX1: number;
    boundingBoxX2: number;
    boundingBoxY1: number;
    boundingBoxY2: number;
    imageWidth: number;
    imageHeight: number;
};
export declare const transformFaceBoundingBox: (box: FaceBoundingBox, edits: AssetEditActionItem[], imageDimensions: ImageDimensions) => FaceBoundingBox;
export declare const transformOcrBoundingBox: (box: AssetOcrResponseDto, edits: AssetEditActionItem[], imageDimensions: ImageDimensions) => AssetOcrResponseDto;
export {};
