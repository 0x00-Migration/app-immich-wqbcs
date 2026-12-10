var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var MediaRepository_1;
import { Injectable } from '@nestjs/common';
import { ExifDateTime, exiftool } from 'exiftool-vendored';
import ffmpeg from 'fluent-ffmpeg';
import { camelCase, upperFirst } from 'lodash-es';
import { Duration } from 'luxon';
import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import { Writable } from 'node:stream';
import sharp from 'sharp';
import { ORIENTATION_TO_SHARP_ROTATION } from "../constants.js";
import { AacProfile, Av1Profile, ColorMatrix, ColorPrimaries, ColorTransfer, Colorspace, H264Profile, HevcProfile, LogLevel, RawExtractedFormat, } from "../enum.js";
import { LoggingRepository } from "./logging.repository.js";
import { handlePromiseError } from "../utils/misc.js";
import { createAffineMatrix } from "../utils/transform.js";
const probe = (input, options) => new Promise((resolve, reject) => ffmpeg.ffprobe(input, options, (error, data) => (error ? reject(error) : resolve(data))));
const pascalCase = (str) => upperFirst(camelCase(str.toLowerCase()));
let MediaRepository = MediaRepository_1 = class MediaRepository {
    logger;
    constructor(logger) {
        this.logger = logger;
        this.logger.setContext(MediaRepository_1.name);
        sharp.concurrency(0);
        sharp.cache({ files: 0 });
    }
    async extract(input) {
        for (const { tag, format } of [
            { tag: 'JpgFromRaw2', format: RawExtractedFormat.Jpeg },
            { tag: 'JpgFromRaw', format: RawExtractedFormat.Jpeg },
            { tag: 'PreviewJXL', format: RawExtractedFormat.Jxl },
            { tag: 'PreviewImage', format: RawExtractedFormat.Jpeg },
        ]) {
            try {
                const buffer = await exiftool.extractBinaryTagToBuffer(tag, input);
                this.logger.debug(`Successfully extracted ${tag} buffer from image`);
                return { buffer, format };
            }
            catch (error) {
                this.logger.debug(`Could not extract ${tag} buffer from image: ${error}`);
            }
        }
        return null;
    }
    async writeExif(tags, output) {
        try {
            const tagsToWrite = {
                ExifImageWidth: tags.exifImageWidth,
                ExifImageHeight: tags.exifImageHeight,
                DateTimeOriginal: tags.dateTimeOriginal && ExifDateTime.fromMillis(tags.dateTimeOriginal.getTime()),
                ModifyDate: tags.modifyDate && ExifDateTime.fromMillis(tags.modifyDate.getTime()),
                TimeZone: tags.timeZone,
                GPSLatitude: tags.latitude,
                GPSLongitude: tags.longitude,
                ProjectionType: tags.projectionType,
                City: tags.city,
                Country: tags.country,
                Make: tags.make,
                Model: tags.model,
                LensModel: tags.lensModel,
                Fnumber: tags.fNumber?.toFixed(1),
                FocalLength: tags.focalLength?.toFixed(1),
                ISO: tags.iso,
                ExposureTime: tags.exposureTime,
                ProfileDescription: tags.profileDescription,
                ColorSpace: tags.colorspace,
                Rating: tags.rating === null ? 0 : tags.rating,
                'Orientation#': tags.orientation ? Number(tags.orientation) : undefined,
            };
            await exiftool.write(output, tagsToWrite, {
                ignoreMinorErrors: true,
                writeArgs: ['-overwrite_original'],
            });
            return true;
        }
        catch (error) {
            this.logger.warn(`Could not write exif data to image: ${error.message}`);
            return false;
        }
    }
    async copyTagGroup(tagGroup, source, target) {
        try {
            await exiftool.write(target, {}, {
                ignoreMinorErrors: true,
                writeArgs: ['-TagsFromFile', source, `-${tagGroup}:all>${tagGroup}:all`, '-overwrite_original'],
            });
            return true;
        }
        catch (error) {
            this.logger.warn(`Could not copy tag data to image: ${error.message}`);
            return false;
        }
    }
    async decodeImage(input, options) {
        const decoded = await this.getImageDecodingPipeline(input, options).raw().toBuffer({ resolveWithObject: true });
        return await this.transform(decoded, options);
    }
    edit(pipeline, edits) {
        const crop = edits.find((edit) => edit.action === 'crop');
        if (crop) {
            pipeline = pipeline.extract({
                left: Math.round(crop.parameters.x),
                top: Math.round(crop.parameters.y),
                width: Math.round(crop.parameters.width),
                height: Math.round(crop.parameters.height),
            });
        }
        const affineEditOperations = edits.filter((edit) => edit.action !== 'crop');
        if (affineEditOperations.length > 0) {
            const { a, b, c, d } = createAffineMatrix(affineEditOperations);
            pipeline = pipeline.affine([
                [a, b],
                [c, d],
            ]);
        }
        return pipeline;
    }
    async generateThumbnail(image, options, output) {
        const transformed = await this.transform(image, options);
        await this.tag(transformed, options.colorspace)
            .toFormat(options.format, {
            quality: options.quality,
            chromaSubsampling: options.quality >= 80 ? '4:4:4' : '4:2:0',
            progressive: options.progressive,
            decodingTier: options.decodingTier,
        })
            .toFile(output);
    }
    getImageDecodingPipeline(input, options) {
        let pipeline = this.encoded(input, options.processInvalidImages ? 'none' : 'error')
            .pipelineColorspace(this.getPipelineColorspace(options.colorspace))
            .withIccProfile(options.colorspace);
        const { angle, flip, flop } = options.orientation ? ORIENTATION_TO_SHARP_ROTATION[options.orientation] : {};
        pipeline = pipeline.rotate(angle);
        if (flip) {
            pipeline = pipeline.flip();
        }
        if (flop) {
            pipeline = pipeline.flop();
        }
        return pipeline;
    }
    getPipelineColorspace(colorspace) {
        return colorspace === Colorspace.Srgb ? 'srgb' : 'rgb16';
    }
    transform(image, { size, fit = 'outside', edits = [] }) {
        if (!size && edits.length === 0) {
            return Promise.resolve(image);
        }
        return this.edit(this.raw(image).pipelineColorspace('scrgb'), edits)
            .resize(size, size, { fit, withoutEnlargement: true })
            .raw()
            .toBuffer({ resolveWithObject: true });
    }
    raw({ data, info: raw }) {
        return sharp(data, { raw, limitInputChannels: false, limitInputPixels: false, unlimited: true });
    }
    encoded(image, failOn) {
        return sharp(image, { failOn, limitInputChannels: false, limitInputPixels: false, unlimited: true });
    }
    tag(image, colorspace) {
        return this.raw(image).pipelineColorspace(this.getPipelineColorspace(colorspace)).withIccProfile(colorspace);
    }
    async generateThumbhash(image, options) {
        const { rgbaToThumbHash } = await import('thumbhash');
        const transformed = await this.transform(image, { edits: options.edits, fit: 'inside', size: 100 });
        const { data, info } = await sharp(transformed.data, { raw: transformed.info })
            .ensureAlpha()
            .raw()
            .toBuffer({ resolveWithObject: true });
        return Buffer.from(rgbaToThumbHash(info.width, info.height, data));
    }
    async probe(input, options) {
        const results = await probe(input, options?.countFrames ? ['-count_packets'] : []);
        return {
            format: {
                formatName: results.format.format_name,
                formatLongName: results.format.format_long_name,
                duration: this.parseFloat(results.format.duration),
                bitrate: this.parseInt(results.format.bit_rate),
            },
            videoStreams: results.streams
                .filter((stream) => stream.codec_type === 'video' && !stream.disposition?.attached_pic)
                .sort((a, b) => this.compareStreams(a, b))
                .map((stream) => {
                const height = this.parseInt(stream.height);
                const dar = this.getDar(stream.display_aspect_ratio);
                return {
                    index: stream.index,
                    height,
                    width: dar ? Math.round(height * dar) : this.parseInt(stream.width),
                    codecName: stream.codec_name === 'h265' ? 'hevc' : (stream.codec_name ?? null),
                    profile: this.parseVideoProfile(stream.codec_name, stream.profile) ?? null,
                    level: this.parseOptionalInt(stream.level),
                    frameCount: this.parseInt(options?.countFrames ? stream.nb_read_packets : stream.nb_frames),
                    frameRate: this.parseFrameRate(stream.avg_frame_rate ?? stream.r_frame_rate),
                    timeBase: this.parseRational(stream.time_base)?.den ?? null,
                    rotation: this.parseInt(stream.rotation),
                    bitrate: this.parseInt(stream.bit_rate),
                    pixelFormat: stream.pix_fmt || 'yuv420p',
                    colorPrimaries: this.parseEnum(ColorPrimaries, stream.color_primaries) ?? ColorPrimaries.Unknown,
                    colorMatrix: this.parseEnum(ColorMatrix, stream.color_space) ?? ColorMatrix.Unknown,
                    colorTransfer: this.parseEnum(ColorTransfer, stream.color_transfer) ?? ColorTransfer.Unknown,
                    dvProfile: this.parseOptionalInt(stream.dv_profile),
                    dvLevel: this.parseOptionalInt(stream.dv_level),
                    dvBlSignalCompatibilityId: this.parseOptionalInt(stream.dv_bl_signal_compatibility_id),
                };
            }),
            audioStreams: results.streams
                .filter((stream) => stream.codec_type === 'audio' && stream.codec_name !== 'unknown')
                .sort((a, b) => this.compareStreams(a, b))
                .map((stream) => ({
                index: stream.index,
                codecName: stream.codec_name ?? null,
                profile: stream.codec_name === 'aac' ? this.parseEnum(AacProfile, stream.profile) : null,
                bitrate: this.parseInt(stream.bit_rate),
            })),
        };
    }
    probePackets(input, streamIndex) {
        const ffprobe = spawn('ffprobe', [
            '-v',
            'error',
            '-select_streams',
            String(streamIndex),
            '-show_entries',
            'packet=pts,duration,flags',
            '-of',
            'csv=p=0',
            input,
        ], { stdio: ['ignore', 'pipe', 'pipe'] });
        let totalDuration = 0;
        const keyframePts = [];
        const keyframeAccDuration = [];
        const keyframeOwnDuration = [];
        const postDiscard = [];
        const parseLine = (line) => {
            if (!line) {
                return;
            }
            const [ptsStr, durationStr, flags] = line.split(',', 3);
            const pts = Number.parseInt(ptsStr);
            const duration = Number.parseInt(durationStr);
            if (Number.isNaN(pts) || Number.isNaN(duration) || !flags) {
                return;
            }
            totalDuration += duration;
            if (flags[1] !== 'D') {
                postDiscard.push({ pts, duration });
            }
            if (flags[0] !== 'K') {
                return;
            }
            keyframePts.push(pts);
            keyframeAccDuration.push(totalDuration);
            keyframeOwnDuration.push(duration);
        };
        let stderr = '';
        let remainder = '';
        ffprobe.stderr.setEncoding('utf8');
        ffprobe.stderr.on('data', (chunk) => (stderr += chunk));
        ffprobe.stdout.setEncoding('utf8');
        ffprobe.stdout.on('data', (chunk) => {
            const lines = chunk.split('\n');
            lines[0] = remainder + lines[0];
            remainder = lines.pop();
            for (const line of lines) {
                parseLine(line);
            }
        });
        return new Promise((resolve, reject) => {
            ffprobe.on('error', reject);
            ffprobe.on('close', (code) => {
                if (code !== 0) {
                    return reject(new Error(`ffprobe exited with code ${code}: ${stderr.trim()}`));
                }
                parseLine(remainder);
                if (postDiscard.length === 0) {
                    return resolve(null);
                }
                resolve({
                    totalDuration,
                    packetCount: postDiscard.length,
                    outputFrames: this.cfrOutputFrames(postDiscard, postDiscard.length / totalDuration),
                    keyframePts,
                    keyframeAccDuration,
                    keyframeOwnDuration,
                });
            });
        });
    }
    transcode(input, output, options) {
        if (!options.twoPass) {
            return new Promise((resolve, reject) => {
                this.configureFfmpegCall(input, output, options)
                    .on('error', reject)
                    .on('end', () => resolve())
                    .run();
            });
        }
        if (typeof output !== 'string') {
            throw new TypeError('Two-pass transcoding does not support writing to a stream');
        }
        return new Promise((resolve, reject) => {
            this.configureFfmpegCall(input, '/dev/null', options)
                .addOptions('-pass', '1')
                .addOptions('-passlogfile', output)
                .addOptions('-f null')
                .on('error', reject)
                .on('end', () => {
                this.configureFfmpegCall(input, output, options)
                    .addOptions('-pass', '2')
                    .addOptions('-passlogfile', output)
                    .on('error', reject)
                    .on('end', () => handlePromiseError(fs.unlink(`${output}-0.log`), this.logger))
                    .on('end', () => handlePromiseError(fs.rm(`${output}-0.log.mbtree`, { force: true }), this.logger))
                    .on('end', () => resolve())
                    .run();
            })
                .run();
        });
    }
    async getImageMetadata(input) {
        const { width = 0, height = 0, hasAlpha = false } = await sharp(input, { unlimited: true }).metadata();
        return { width, height, isTransparent: hasAlpha };
    }
    configureFfmpegCall(input, output, options) {
        const ffmpegCall = ffmpeg(input, { niceness: 10 })
            .inputOptions(options.inputOptions)
            .outputOptions(options.outputOptions)
            .output(output)
            .on('start', (command) => this.logger.debug(command))
            .on('error', (error, _, stderr) => this.logger.error(stderr || error));
        const { frameCount, percentInterval } = options.progress;
        const frameInterval = Math.ceil(frameCount / (100 / percentInterval));
        if (this.logger.isLevelEnabled(LogLevel.Debug) && frameCount && frameInterval) {
            let lastProgressFrame = 0;
            ffmpegCall.on('progress', (progress) => {
                if (progress.frames - lastProgressFrame < frameInterval) {
                    return;
                }
                lastProgressFrame = progress.frames;
                const percent = ((progress.frames / frameCount) * 100).toFixed(2);
                const ms = progress.currentFps ? Math.floor((frameCount - progress.frames) / progress.currentFps) * 1000 : 0;
                const duration = ms ? Duration.fromMillis(ms).rescale().toHuman({ unitDisplay: 'narrow' }) : '';
                const outputText = output instanceof Writable ? 'stream' : output.split('/').pop();
                this.logger.debug(`Transcoding ${percent}% done${duration ? `, estimated ${duration} remaining` : ''} for output ${outputText}`);
            });
        }
        return ffmpegCall;
    }
    parseInt(value) {
        return Number.parseInt(value) || 0;
    }
    parseFloat(value) {
        return Number.parseFloat(value) || 0;
    }
    parseOptionalInt(value) {
        const parsed = Number.parseInt(value);
        return Number.isNaN(parsed) ? null : parsed;
    }
    parseEnum(enumObj, value) {
        return value && typeof value === 'string'
            ? (enumObj[pascalCase(value)] ?? null)
            : null;
    }
    parseRational(value) {
        if (value) {
            const [num, den = 1] = value.split('/').map(Number);
            if (num && den) {
                return { num, den };
            }
        }
        return null;
    }
    parseFrameRate(value) {
        const r = this.parseRational(value);
        return r ? r.num / r.den : null;
    }
    getDar(dar) {
        if (dar) {
            const [darW, darH] = dar.split(':').map(Number);
            if (darW && darH) {
                return darW / darH;
            }
        }
        return 0;
    }
    parseVideoProfile(codec, profile) {
        switch (codec) {
            case 'h264': {
                return this.parseEnum(H264Profile, profile);
            }
            case 'h265':
            case 'hevc': {
                return this.parseEnum(HevcProfile, profile);
            }
            case 'av1': {
                return this.parseEnum(Av1Profile, profile);
            }
            default: {
                return null;
            }
        }
    }
    compareStreams(a, b) {
        const d = (b.disposition?.default ?? 0) - (a.disposition?.default ?? 0);
        if (d !== 0) {
            return d;
        }
        return this.parseInt(b.bit_rate) - this.parseInt(a.bit_rate);
    }
    cfrOutputFrames(packets, slotsPerTick) {
        packets.sort((a, b) => a.pts - b.pts);
        const firstPts = packets[0].pts;
        let outputFrames = 0;
        let nextPts = 0;
        const history = [0, 0, 0];
        for (const pkt of packets) {
            const syncIpts = (pkt.pts - firstPts) * slotsPerTick;
            const duration = pkt.duration * slotsPerTick;
            let delta0 = syncIpts - nextPts;
            const delta = delta0 + duration;
            if (delta0 < 0 && delta > 0) {
                delta0 = 0;
            }
            let nb = 1;
            let nbPrev = 0;
            if (delta < -1.1) {
                nb = 0;
            }
            else if (delta > 1.1) {
                nb = Math.round(delta);
                if (delta0 > 1.1) {
                    nbPrev = Math.round(delta0 - 0.6);
                }
            }
            outputFrames += nb;
            nextPts += nb;
            history[2] = history[1];
            history[1] = history[0];
            history[0] = nbPrev;
        }
        const median = history.sort((a, b) => a - b)[1];
        return outputFrames + median;
    }
};
MediaRepository = MediaRepository_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [LoggingRepository])
], MediaRepository);
export { MediaRepository };
//# sourceMappingURL=media.repository.js.map