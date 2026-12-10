import z from 'zod';
import { AudioCodec, CQMode, Colorspace, HlsVideoResolution, ImageFormat, LogLevel, OAuthTokenEndpointAuthMethod, ReleaseChannel, ToneMapping, TranscodeHardwareAcceleration, TranscodePolicy, VideoCodec, VideoContainer } from "../enum.js";
declare const AdminConfigSchemaWithVisibility: z.ZodObject<{
    backup: z.ZodObject<{
        beta: z.ZodOptional<z.ZodDefault<z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>>>;
        database: z.ZodObject<{
            enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
            cronExpression: z.ZodString;
            keepLastAmount: z.ZodInt;
        }, z.z.core.$strip>;
    }, z.z.core.$strip>;
    ffmpeg: z.ZodObject<{
        crf: z.z.ZodCoercedNumber<unknown>;
        threads: z.z.ZodCoercedNumber<unknown>;
        preset: z.ZodString;
        targetVideoCodec: z.ZodEnum<typeof VideoCodec>;
        acceptedVideoCodecs: z.ZodArray<z.ZodEnum<typeof VideoCodec>>;
        targetAudioCodec: z.ZodEnum<typeof AudioCodec>;
        acceptedAudioCodecs: z.ZodArray<z.ZodEnum<typeof AudioCodec>>;
        acceptedContainers: z.ZodArray<z.ZodEnum<typeof VideoContainer>>;
        targetResolution: z.ZodString;
        maxBitrate: z.ZodString;
        bframes: z.z.ZodCoercedNumber<unknown>;
        refs: z.z.ZodCoercedNumber<unknown>;
        gopSize: z.z.ZodCoercedNumber<unknown>;
        temporalAQ: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        cqMode: z.ZodEnum<typeof CQMode>;
        twoPass: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        preferredHwDevice: z.ZodString;
        transcode: z.ZodEnum<typeof TranscodePolicy>;
        accel: z.ZodEnum<typeof TranscodeHardwareAcceleration>;
        accelDecode: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        tonemap: z.ZodEnum<typeof ToneMapping>;
        realtime: z.ZodObject<{
            enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
            videoCodecs: z.ZodArray<z.ZodEnum<typeof VideoCodec>>;
            resolutions: z.ZodArray<z.ZodEnum<typeof HlsVideoResolution>>;
        }, z.z.core.$strip>;
    }, z.z.core.$strip>;
    integrityChecks: z.ZodObject<{
        missingFiles: z.ZodObject<{
            enabled: z.ZodBoolean;
            cronExpression: z.ZodString;
        }, z.z.core.$strip>;
        untrackedFiles: z.ZodObject<{
            enabled: z.ZodBoolean;
            cronExpression: z.ZodString;
        }, z.z.core.$strip>;
        checksumFiles: z.ZodObject<{
            enabled: z.ZodBoolean;
            cronExpression: z.ZodString;
            timeLimit: z.ZodInt;
            percentageLimit: z.ZodFloat32;
        }, z.z.core.$strip>;
    }, z.z.core.$strip>;
    job: z.ZodObject<{
        thumbnailGeneration: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
        metadataExtraction: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
        videoConversion: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
        faceDetection: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
        smartSearch: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
        backgroundTask: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
        migration: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
        search: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
        sidecar: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
        library: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
        notifications: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
        ocr: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
        workflow: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
        editor: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
        integrityCheck: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
    }, z.z.core.$strip>;
    logging: z.ZodObject<{
        enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        level: z.ZodEnum<typeof LogLevel>;
    }, z.z.core.$strip>;
    machineLearning: z.ZodObject<{
        enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        urls: z.ZodArray<z.ZodString>;
        availabilityChecks: z.ZodObject<{
            enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
            timeout: z.ZodInt;
            interval: z.ZodInt;
        }, z.z.core.$strip>;
        clip: z.ZodObject<{
            enabled: z.ZodBoolean;
            modelName: z.ZodString;
        }, z.z.core.$strip>;
        duplicateDetection: z.ZodObject<{
            enabled: z.ZodBoolean;
            maxDistance: z.ZodNumber;
        }, z.z.core.$strip>;
        facialRecognition: z.ZodObject<{
            enabled: z.ZodBoolean;
            modelName: z.ZodString;
            minScore: z.ZodNumber;
            maxDistance: z.ZodNumber;
            minFaces: z.ZodInt;
        }, z.z.core.$strip>;
        ocr: z.ZodObject<{
            enabled: z.ZodBoolean;
            modelName: z.ZodString;
            maxResolution: z.ZodInt;
            minDetectionScore: z.ZodNumber;
            minRecognitionScore: z.ZodNumber;
        }, z.z.core.$strip>;
    }, z.z.core.$strip>;
    map: z.ZodObject<{
        enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        lightStyle: z.ZodURL;
        darkStyle: z.ZodURL;
    }, z.z.core.$strip>;
    reverseGeocoding: z.ZodObject<{
        enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
    }, z.z.core.$strip>;
    metadata: z.ZodObject<{
        faces: z.ZodObject<{
            import: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        }, z.z.core.$strip>;
    }, z.z.core.$strip>;
    oauth: z.ZodPipe<z.ZodObject<{
        autoLaunch: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        autoRegister: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        buttonText: z.ZodString;
        clientId: z.ZodString;
        clientSecret: z.ZodString;
        tokenEndpointAuthMethod: z.ZodEnum<typeof OAuthTokenEndpointAuthMethod>;
        timeout: z.ZodInt;
        allowInsecureRequests: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        defaultStorageQuota: z.ZodNullable<z.ZodInt>;
        enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        issuerUrl: z.ZodString;
        accountManagementUrl: z.ZodDefault<z.ZodOptional<z.ZodString>>;
        scope: z.ZodString;
        prompt: z.ZodString;
        endSessionEndpoint: z.ZodString;
        signingAlgorithm: z.ZodString;
        profileSigningAlgorithm: z.ZodString;
        storageLabelClaim: z.ZodString;
        storageQuotaClaim: z.ZodString;
        roleClaim: z.ZodString;
        mobileOverrideEnabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        mobileRedirectUri: z.ZodString;
    }, z.z.core.$strip>, z.ZodTransform<{
        autoLaunch: boolean;
        autoRegister: boolean;
        buttonText: string;
        clientId: string;
        clientSecret: string;
        tokenEndpointAuthMethod: OAuthTokenEndpointAuthMethod;
        timeout: number;
        allowInsecureRequests: boolean;
        defaultStorageQuota: number | null;
        enabled: boolean;
        issuerUrl: string;
        accountManagementUrl: string;
        scope: string;
        prompt: string;
        endSessionEndpoint: string;
        signingAlgorithm: string;
        profileSigningAlgorithm: string;
        storageLabelClaim: string;
        storageQuotaClaim: string;
        roleClaim: string;
        mobileOverrideEnabled: boolean;
        mobileRedirectUri: string;
    }, {
        autoLaunch: boolean;
        autoRegister: boolean;
        buttonText: string;
        clientId: string;
        clientSecret: string;
        tokenEndpointAuthMethod: OAuthTokenEndpointAuthMethod;
        timeout: number;
        allowInsecureRequests: boolean;
        defaultStorageQuota: number | null;
        enabled: boolean;
        issuerUrl: string;
        accountManagementUrl: string;
        scope: string;
        prompt: string;
        endSessionEndpoint: string;
        signingAlgorithm: string;
        profileSigningAlgorithm: string;
        storageLabelClaim: string;
        storageQuotaClaim: string;
        roleClaim: string;
        mobileOverrideEnabled: boolean;
        mobileRedirectUri: string;
    }>>;
    passkey: z.ZodObject<{
        enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        domain: z.ZodNullable<z.ZodURL>;
        additionalDomains: z.ZodArray<z.ZodURL>;
    }, z.z.core.$strip>;
    passwordLogin: z.ZodObject<{
        enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
    }, z.z.core.$strip>;
    storageTemplate: z.ZodObject<{
        enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        hashVerificationEnabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        template: z.ZodString;
    }, z.z.core.$strip>;
    image: z.ZodObject<{
        thumbnail: z.ZodObject<{
            format: z.ZodEnum<typeof ImageFormat>;
            quality: z.ZodInt;
            size: z.ZodInt;
            progressive: z.ZodOptional<z.ZodDefault<z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>>>;
        }, z.z.core.$strip>;
        preview: z.ZodObject<{
            format: z.ZodEnum<typeof ImageFormat>;
            quality: z.ZodInt;
            size: z.ZodInt;
            progressive: z.ZodOptional<z.ZodDefault<z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>>>;
        }, z.z.core.$strip>;
        fullsize: z.ZodObject<{
            enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
            format: z.ZodEnum<typeof ImageFormat>;
            quality: z.ZodInt;
            progressive: z.ZodOptional<z.ZodDefault<z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>>>;
        }, z.z.core.$strip>;
        colorspace: z.ZodEnum<typeof Colorspace>;
        extractEmbedded: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
    }, z.z.core.$strip>;
    newVersionCheck: z.ZodObject<{
        enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        channel: z.ZodEnum<typeof ReleaseChannel>;
    }, z.z.core.$strip>;
    nightlyTasks: z.ZodObject<{
        startTime: z.z.ZodISOTime;
        databaseCleanup: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        missingThumbnails: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        clusterNewFaces: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        generateMemories: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        syncQuotaUsage: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
    }, z.z.core.$strip>;
    trash: z.ZodObject<{
        enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        days: z.ZodInt;
    }, z.z.core.$strip>;
    theme: z.ZodObject<{
        customCss: z.ZodString;
    }, z.z.core.$strip>;
    library: z.ZodObject<{
        scan: z.ZodObject<{
            enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
            cronExpression: z.ZodString;
        }, z.z.core.$strip>;
        watch: z.ZodObject<{
            enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        }, z.z.core.$strip>;
    }, z.z.core.$strip>;
    notifications: z.ZodObject<{
        smtp: z.ZodObject<{
            enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
            from: z.ZodString;
            replyTo: z.ZodString;
            transport: z.ZodObject<{
                ignoreCert: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
                host: z.ZodString;
                port: z.ZodInt;
                secure: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
                username: z.ZodString;
                password: z.ZodString;
            }, z.z.core.$strip>;
        }, z.z.core.$strip>;
    }, z.z.core.$strip>;
    templates: z.ZodObject<{
        email: z.ZodObject<{
            welcomeTemplate: z.ZodString;
            albumInviteTemplate: z.ZodString;
            albumUpdateTemplate: z.ZodString;
        }, z.z.core.$strip>;
    }, z.z.core.$strip>;
    server: z.ZodObject<{
        externalDomain: z.ZodString;
        loginPageMessage: z.ZodString;
        publicUsers: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
    }, z.z.core.$strip>;
    user: z.ZodObject<{
        deleteDelay: z.ZodInt;
    }, z.z.core.$strip>;
}, z.z.core.$strip>;
export type SystemConfig = z.infer<typeof AdminConfigSchemaWithVisibility>;
export type MachineLearningConfig = SystemConfig['machineLearning'];
declare const AdminConfigDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    backup: z.ZodObject<{
        beta: z.ZodOptional<z.ZodDefault<z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>>>;
        database: z.ZodObject<{
            enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
            cronExpression: z.ZodString;
            keepLastAmount: z.ZodInt;
        }, z.z.core.$strip>;
    }, z.z.core.$strip>;
    ffmpeg: z.ZodObject<{
        crf: z.z.ZodCoercedNumber<unknown>;
        threads: z.z.ZodCoercedNumber<unknown>;
        preset: z.ZodString;
        targetVideoCodec: z.ZodEnum<typeof VideoCodec>;
        acceptedVideoCodecs: z.ZodArray<z.ZodEnum<typeof VideoCodec>>;
        targetAudioCodec: z.ZodEnum<typeof AudioCodec>;
        acceptedAudioCodecs: z.ZodArray<z.ZodEnum<typeof AudioCodec>>;
        acceptedContainers: z.ZodArray<z.ZodEnum<typeof VideoContainer>>;
        targetResolution: z.ZodString;
        maxBitrate: z.ZodString;
        bframes: z.z.ZodCoercedNumber<unknown>;
        refs: z.z.ZodCoercedNumber<unknown>;
        gopSize: z.z.ZodCoercedNumber<unknown>;
        temporalAQ: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        cqMode: z.ZodEnum<typeof CQMode>;
        twoPass: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        preferredHwDevice: z.ZodString;
        transcode: z.ZodEnum<typeof TranscodePolicy>;
        accel: z.ZodEnum<typeof TranscodeHardwareAcceleration>;
        accelDecode: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        tonemap: z.ZodEnum<typeof ToneMapping>;
        realtime: z.ZodObject<{
            enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
            videoCodecs: z.ZodArray<z.ZodEnum<typeof VideoCodec>>;
            resolutions: z.ZodArray<z.ZodEnum<typeof HlsVideoResolution>>;
        }, z.z.core.$strip>;
    }, z.z.core.$strip>;
    integrityChecks: z.ZodObject<{
        missingFiles: z.ZodObject<{
            enabled: z.ZodBoolean;
            cronExpression: z.ZodString;
        }, z.z.core.$strip>;
        untrackedFiles: z.ZodObject<{
            enabled: z.ZodBoolean;
            cronExpression: z.ZodString;
        }, z.z.core.$strip>;
        checksumFiles: z.ZodObject<{
            enabled: z.ZodBoolean;
            cronExpression: z.ZodString;
            timeLimit: z.ZodInt;
            percentageLimit: z.ZodFloat32;
        }, z.z.core.$strip>;
    }, z.z.core.$strip>;
    job: z.ZodObject<{
        thumbnailGeneration: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
        metadataExtraction: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
        videoConversion: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
        faceDetection: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
        smartSearch: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
        backgroundTask: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
        migration: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
        search: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
        sidecar: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
        library: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
        notifications: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
        ocr: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
        workflow: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
        editor: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
        integrityCheck: z.ZodObject<{
            concurrency: z.ZodInt;
        }, z.z.core.$strip>;
    }, z.z.core.$strip>;
    logging: z.ZodObject<{
        enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        level: z.ZodEnum<typeof LogLevel>;
    }, z.z.core.$strip>;
    machineLearning: z.ZodObject<{
        enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        urls: z.ZodArray<z.ZodString>;
        availabilityChecks: z.ZodObject<{
            enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
            timeout: z.ZodInt;
            interval: z.ZodInt;
        }, z.z.core.$strip>;
        clip: z.ZodObject<{
            enabled: z.ZodBoolean;
            modelName: z.ZodString;
        }, z.z.core.$strip>;
        duplicateDetection: z.ZodObject<{
            enabled: z.ZodBoolean;
            maxDistance: z.ZodNumber;
        }, z.z.core.$strip>;
        facialRecognition: z.ZodObject<{
            enabled: z.ZodBoolean;
            modelName: z.ZodString;
            minScore: z.ZodNumber;
            maxDistance: z.ZodNumber;
            minFaces: z.ZodInt;
        }, z.z.core.$strip>;
        ocr: z.ZodObject<{
            enabled: z.ZodBoolean;
            modelName: z.ZodString;
            maxResolution: z.ZodInt;
            minDetectionScore: z.ZodNumber;
            minRecognitionScore: z.ZodNumber;
        }, z.z.core.$strip>;
    }, z.z.core.$strip>;
    map: z.ZodObject<{
        enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        lightStyle: z.ZodURL;
        darkStyle: z.ZodURL;
    }, z.z.core.$strip>;
    reverseGeocoding: z.ZodObject<{
        enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
    }, z.z.core.$strip>;
    metadata: z.ZodObject<{
        faces: z.ZodObject<{
            import: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        }, z.z.core.$strip>;
    }, z.z.core.$strip>;
    oauth: z.ZodPipe<z.ZodObject<{
        autoLaunch: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        autoRegister: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        buttonText: z.ZodString;
        clientId: z.ZodString;
        clientSecret: z.ZodString;
        tokenEndpointAuthMethod: z.ZodEnum<typeof OAuthTokenEndpointAuthMethod>;
        timeout: z.ZodInt;
        allowInsecureRequests: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        defaultStorageQuota: z.ZodNullable<z.ZodInt>;
        enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        issuerUrl: z.ZodString;
        accountManagementUrl: z.ZodDefault<z.ZodOptional<z.ZodString>>;
        scope: z.ZodString;
        prompt: z.ZodString;
        endSessionEndpoint: z.ZodString;
        signingAlgorithm: z.ZodString;
        profileSigningAlgorithm: z.ZodString;
        storageLabelClaim: z.ZodString;
        storageQuotaClaim: z.ZodString;
        roleClaim: z.ZodString;
        mobileOverrideEnabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        mobileRedirectUri: z.ZodString;
    }, z.z.core.$strip>, z.ZodTransform<{
        autoLaunch: boolean;
        autoRegister: boolean;
        buttonText: string;
        clientId: string;
        clientSecret: string;
        tokenEndpointAuthMethod: OAuthTokenEndpointAuthMethod;
        timeout: number;
        allowInsecureRequests: boolean;
        defaultStorageQuota: number | null;
        enabled: boolean;
        issuerUrl: string;
        accountManagementUrl: string;
        scope: string;
        prompt: string;
        endSessionEndpoint: string;
        signingAlgorithm: string;
        profileSigningAlgorithm: string;
        storageLabelClaim: string;
        storageQuotaClaim: string;
        roleClaim: string;
        mobileOverrideEnabled: boolean;
        mobileRedirectUri: string;
    }, {
        autoLaunch: boolean;
        autoRegister: boolean;
        buttonText: string;
        clientId: string;
        clientSecret: string;
        tokenEndpointAuthMethod: OAuthTokenEndpointAuthMethod;
        timeout: number;
        allowInsecureRequests: boolean;
        defaultStorageQuota: number | null;
        enabled: boolean;
        issuerUrl: string;
        accountManagementUrl: string;
        scope: string;
        prompt: string;
        endSessionEndpoint: string;
        signingAlgorithm: string;
        profileSigningAlgorithm: string;
        storageLabelClaim: string;
        storageQuotaClaim: string;
        roleClaim: string;
        mobileOverrideEnabled: boolean;
        mobileRedirectUri: string;
    }>>;
    passkey: z.ZodObject<{
        enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        domain: z.ZodNullable<z.ZodURL>;
        additionalDomains: z.ZodArray<z.ZodURL>;
    }, z.z.core.$strip>;
    passwordLogin: z.ZodObject<{
        enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
    }, z.z.core.$strip>;
    storageTemplate: z.ZodObject<{
        enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        hashVerificationEnabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        template: z.ZodString;
    }, z.z.core.$strip>;
    image: z.ZodObject<{
        thumbnail: z.ZodObject<{
            format: z.ZodEnum<typeof ImageFormat>;
            quality: z.ZodInt;
            size: z.ZodInt;
            progressive: z.ZodOptional<z.ZodDefault<z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>>>;
        }, z.z.core.$strip>;
        preview: z.ZodObject<{
            format: z.ZodEnum<typeof ImageFormat>;
            quality: z.ZodInt;
            size: z.ZodInt;
            progressive: z.ZodOptional<z.ZodDefault<z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>>>;
        }, z.z.core.$strip>;
        fullsize: z.ZodObject<{
            enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
            format: z.ZodEnum<typeof ImageFormat>;
            quality: z.ZodInt;
            progressive: z.ZodOptional<z.ZodDefault<z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>>>;
        }, z.z.core.$strip>;
        colorspace: z.ZodEnum<typeof Colorspace>;
        extractEmbedded: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
    }, z.z.core.$strip>;
    newVersionCheck: z.ZodObject<{
        enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        channel: z.ZodEnum<typeof ReleaseChannel>;
    }, z.z.core.$strip>;
    nightlyTasks: z.ZodObject<{
        startTime: z.z.ZodISOTime;
        databaseCleanup: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        missingThumbnails: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        clusterNewFaces: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        generateMemories: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        syncQuotaUsage: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
    }, z.z.core.$strip>;
    trash: z.ZodObject<{
        enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        days: z.ZodInt;
    }, z.z.core.$strip>;
    theme: z.ZodObject<{
        customCss: z.ZodString;
    }, z.z.core.$strip>;
    library: z.ZodObject<{
        scan: z.ZodObject<{
            enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
            cronExpression: z.ZodString;
        }, z.z.core.$strip>;
        watch: z.ZodObject<{
            enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        }, z.z.core.$strip>;
    }, z.z.core.$strip>;
    notifications: z.ZodObject<{
        smtp: z.ZodObject<{
            enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
            from: z.ZodString;
            replyTo: z.ZodString;
            transport: z.ZodObject<{
                ignoreCert: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
                host: z.ZodString;
                port: z.ZodInt;
                secure: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
                username: z.ZodString;
                password: z.ZodString;
            }, z.z.core.$strip>;
        }, z.z.core.$strip>;
    }, z.z.core.$strip>;
    templates: z.ZodObject<{
        email: z.ZodObject<{
            welcomeTemplate: z.ZodString;
            albumInviteTemplate: z.ZodString;
            albumUpdateTemplate: z.ZodString;
        }, z.z.core.$strip>;
    }, z.z.core.$strip>;
    server: z.ZodObject<{
        externalDomain: z.ZodString;
        loginPageMessage: z.ZodString;
        publicUsers: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
    }, z.z.core.$strip>;
    user: z.ZodObject<{
        deleteDelay: z.ZodInt;
    }, z.z.core.$strip>;
}, z.z.core.$strip>, false>;
export declare class AdminConfigDto extends AdminConfigDto_base {
}
declare const UserConfigDto_base: import("nestjs-zod").ZodDto<z.ZodType<{
    backup?: {
        database?: {
            enabled?: boolean | undefined;
            cronExpression?: string | undefined;
            keepLastAmount?: number | undefined;
        } | undefined;
        beta?: boolean | undefined;
    } | undefined;
    ffmpeg?: {
        crf?: number | undefined;
        threads?: number | undefined;
        preset?: string | undefined;
        targetVideoCodec?: VideoCodec | undefined;
        acceptedVideoCodecs?: VideoCodec[] | undefined;
        targetAudioCodec?: AudioCodec | undefined;
        acceptedAudioCodecs?: AudioCodec[] | undefined;
        acceptedContainers?: VideoContainer[] | undefined;
        targetResolution?: string | undefined;
        maxBitrate?: string | undefined;
        bframes?: number | undefined;
        refs?: number | undefined;
        gopSize?: number | undefined;
        temporalAQ?: boolean | undefined;
        cqMode?: CQMode | undefined;
        twoPass?: boolean | undefined;
        preferredHwDevice?: string | undefined;
        transcode?: TranscodePolicy | undefined;
        accel?: TranscodeHardwareAcceleration | undefined;
        accelDecode?: boolean | undefined;
        tonemap?: ToneMapping | undefined;
        realtime?: {
            enabled?: boolean | undefined;
            videoCodecs?: VideoCodec[] | undefined;
            resolutions?: HlsVideoResolution[] | undefined;
        } | undefined;
    } | undefined;
    integrityChecks?: {
        missingFiles?: {
            enabled?: boolean | undefined;
            cronExpression?: string | undefined;
        } | undefined;
        untrackedFiles?: {
            enabled?: boolean | undefined;
            cronExpression?: string | undefined;
        } | undefined;
        checksumFiles?: {
            enabled?: boolean | undefined;
            cronExpression?: string | undefined;
            timeLimit?: number | undefined;
            percentageLimit?: number | undefined;
        } | undefined;
    } | undefined;
    job?: {
        thumbnailGeneration?: {
            concurrency?: number | undefined;
        } | undefined;
        metadataExtraction?: {
            concurrency?: number | undefined;
        } | undefined;
        videoConversion?: {
            concurrency?: number | undefined;
        } | undefined;
        faceDetection?: {
            concurrency?: number | undefined;
        } | undefined;
        smartSearch?: {
            concurrency?: number | undefined;
        } | undefined;
        backgroundTask?: {
            concurrency?: number | undefined;
        } | undefined;
        migration?: {
            concurrency?: number | undefined;
        } | undefined;
        search?: {
            concurrency?: number | undefined;
        } | undefined;
        sidecar?: {
            concurrency?: number | undefined;
        } | undefined;
        library?: {
            concurrency?: number | undefined;
        } | undefined;
        notifications?: {
            concurrency?: number | undefined;
        } | undefined;
        ocr?: {
            concurrency?: number | undefined;
        } | undefined;
        workflow?: {
            concurrency?: number | undefined;
        } | undefined;
        editor?: {
            concurrency?: number | undefined;
        } | undefined;
        integrityCheck?: {
            concurrency?: number | undefined;
        } | undefined;
    } | undefined;
    logging?: {
        enabled?: boolean | undefined;
        level?: LogLevel | undefined;
    } | undefined;
    machineLearning?: {
        enabled?: boolean | undefined;
        urls?: string[] | undefined;
        availabilityChecks?: {
            enabled?: boolean | undefined;
            timeout?: number | undefined;
            interval?: number | undefined;
        } | undefined;
        clip?: {
            enabled?: boolean | undefined;
            modelName?: string | undefined;
        } | undefined;
        duplicateDetection?: {
            enabled?: boolean | undefined;
            maxDistance?: number | undefined;
        } | undefined;
        facialRecognition?: {
            enabled?: boolean | undefined;
            modelName?: string | undefined;
            minScore?: number | undefined;
            maxDistance?: number | undefined;
            minFaces?: number | undefined;
        } | undefined;
        ocr?: {
            enabled?: boolean | undefined;
            modelName?: string | undefined;
            maxResolution?: number | undefined;
            minDetectionScore?: number | undefined;
            minRecognitionScore?: number | undefined;
        } | undefined;
    } | undefined;
    map?: {
        enabled?: boolean | undefined;
        lightStyle?: string | undefined;
        darkStyle?: string | undefined;
    } | undefined;
    reverseGeocoding?: {
        enabled?: boolean | undefined;
    } | undefined;
    metadata?: {
        faces?: {
            import?: boolean | undefined;
        } | undefined;
    } | undefined;
    oauth?: {
        autoLaunch?: boolean | undefined;
        autoRegister?: boolean | undefined;
        buttonText?: string | undefined;
        clientId?: string | undefined;
        clientSecret?: string | undefined;
        tokenEndpointAuthMethod?: OAuthTokenEndpointAuthMethod | undefined;
        timeout?: number | undefined;
        allowInsecureRequests?: boolean | undefined;
        defaultStorageQuota?: number | null | undefined;
        enabled?: boolean | undefined;
        issuerUrl?: string | undefined;
        accountManagementUrl?: string | undefined;
        scope?: string | undefined;
        prompt?: string | undefined;
        endSessionEndpoint?: string | undefined;
        signingAlgorithm?: string | undefined;
        profileSigningAlgorithm?: string | undefined;
        storageLabelClaim?: string | undefined;
        storageQuotaClaim?: string | undefined;
        roleClaim?: string | undefined;
        mobileOverrideEnabled?: boolean | undefined;
        mobileRedirectUri?: string | undefined;
    } | undefined;
    passkey?: {
        enabled?: boolean | undefined;
        domain?: string | null | undefined;
        additionalDomains?: string[] | undefined;
    } | undefined;
    passwordLogin?: {
        enabled?: boolean | undefined;
    } | undefined;
    storageTemplate?: {
        enabled?: boolean | undefined;
        hashVerificationEnabled?: boolean | undefined;
        template?: string | undefined;
    } | undefined;
    image?: {
        thumbnail?: {
            format?: ImageFormat | undefined;
            quality?: number | undefined;
            size?: number | undefined;
            progressive?: boolean | undefined;
        } | undefined;
        preview?: {
            format?: ImageFormat | undefined;
            quality?: number | undefined;
            size?: number | undefined;
            progressive?: boolean | undefined;
        } | undefined;
        fullsize?: {
            enabled?: boolean | undefined;
            format?: ImageFormat | undefined;
            quality?: number | undefined;
            progressive?: boolean | undefined;
        } | undefined;
        colorspace?: Colorspace | undefined;
        extractEmbedded?: boolean | undefined;
    } | undefined;
    newVersionCheck?: {
        enabled?: boolean | undefined;
        channel?: ReleaseChannel | undefined;
    } | undefined;
    nightlyTasks?: {
        startTime?: string | undefined;
        databaseCleanup?: boolean | undefined;
        missingThumbnails?: boolean | undefined;
        clusterNewFaces?: boolean | undefined;
        generateMemories?: boolean | undefined;
        syncQuotaUsage?: boolean | undefined;
    } | undefined;
    trash?: {
        enabled?: boolean | undefined;
        days?: number | undefined;
    } | undefined;
    theme?: {
        customCss?: string | undefined;
    } | undefined;
    library?: {
        scan?: {
            enabled?: boolean | undefined;
            cronExpression?: string | undefined;
        } | undefined;
        watch?: {
            enabled?: boolean | undefined;
        } | undefined;
    } | undefined;
    notifications?: {
        smtp?: {
            enabled?: boolean | undefined;
            from?: string | undefined;
            replyTo?: string | undefined;
            transport?: {
                ignoreCert?: boolean | undefined;
                host?: string | undefined;
                port?: number | undefined;
                secure?: boolean | undefined;
                username?: string | undefined;
                password?: string | undefined;
            } | undefined;
        } | undefined;
    } | undefined;
    templates?: {
        email?: {
            welcomeTemplate?: string | undefined;
            albumInviteTemplate?: string | undefined;
            albumUpdateTemplate?: string | undefined;
        } | undefined;
    } | undefined;
    server?: {
        externalDomain?: string | undefined;
        loginPageMessage?: string | undefined;
        publicUsers?: boolean | undefined;
    } | undefined;
    user?: {
        deleteDelay?: number | undefined;
    } | undefined;
}, unknown, z.z.core.$ZodTypeInternals<{
    backup?: {
        database?: {
            enabled?: boolean | undefined;
            cronExpression?: string | undefined;
            keepLastAmount?: number | undefined;
        } | undefined;
        beta?: boolean | undefined;
    } | undefined;
    ffmpeg?: {
        crf?: number | undefined;
        threads?: number | undefined;
        preset?: string | undefined;
        targetVideoCodec?: VideoCodec | undefined;
        acceptedVideoCodecs?: VideoCodec[] | undefined;
        targetAudioCodec?: AudioCodec | undefined;
        acceptedAudioCodecs?: AudioCodec[] | undefined;
        acceptedContainers?: VideoContainer[] | undefined;
        targetResolution?: string | undefined;
        maxBitrate?: string | undefined;
        bframes?: number | undefined;
        refs?: number | undefined;
        gopSize?: number | undefined;
        temporalAQ?: boolean | undefined;
        cqMode?: CQMode | undefined;
        twoPass?: boolean | undefined;
        preferredHwDevice?: string | undefined;
        transcode?: TranscodePolicy | undefined;
        accel?: TranscodeHardwareAcceleration | undefined;
        accelDecode?: boolean | undefined;
        tonemap?: ToneMapping | undefined;
        realtime?: {
            enabled?: boolean | undefined;
            videoCodecs?: VideoCodec[] | undefined;
            resolutions?: HlsVideoResolution[] | undefined;
        } | undefined;
    } | undefined;
    integrityChecks?: {
        missingFiles?: {
            enabled?: boolean | undefined;
            cronExpression?: string | undefined;
        } | undefined;
        untrackedFiles?: {
            enabled?: boolean | undefined;
            cronExpression?: string | undefined;
        } | undefined;
        checksumFiles?: {
            enabled?: boolean | undefined;
            cronExpression?: string | undefined;
            timeLimit?: number | undefined;
            percentageLimit?: number | undefined;
        } | undefined;
    } | undefined;
    job?: {
        thumbnailGeneration?: {
            concurrency?: number | undefined;
        } | undefined;
        metadataExtraction?: {
            concurrency?: number | undefined;
        } | undefined;
        videoConversion?: {
            concurrency?: number | undefined;
        } | undefined;
        faceDetection?: {
            concurrency?: number | undefined;
        } | undefined;
        smartSearch?: {
            concurrency?: number | undefined;
        } | undefined;
        backgroundTask?: {
            concurrency?: number | undefined;
        } | undefined;
        migration?: {
            concurrency?: number | undefined;
        } | undefined;
        search?: {
            concurrency?: number | undefined;
        } | undefined;
        sidecar?: {
            concurrency?: number | undefined;
        } | undefined;
        library?: {
            concurrency?: number | undefined;
        } | undefined;
        notifications?: {
            concurrency?: number | undefined;
        } | undefined;
        ocr?: {
            concurrency?: number | undefined;
        } | undefined;
        workflow?: {
            concurrency?: number | undefined;
        } | undefined;
        editor?: {
            concurrency?: number | undefined;
        } | undefined;
        integrityCheck?: {
            concurrency?: number | undefined;
        } | undefined;
    } | undefined;
    logging?: {
        enabled?: boolean | undefined;
        level?: LogLevel | undefined;
    } | undefined;
    machineLearning?: {
        enabled?: boolean | undefined;
        urls?: string[] | undefined;
        availabilityChecks?: {
            enabled?: boolean | undefined;
            timeout?: number | undefined;
            interval?: number | undefined;
        } | undefined;
        clip?: {
            enabled?: boolean | undefined;
            modelName?: string | undefined;
        } | undefined;
        duplicateDetection?: {
            enabled?: boolean | undefined;
            maxDistance?: number | undefined;
        } | undefined;
        facialRecognition?: {
            enabled?: boolean | undefined;
            modelName?: string | undefined;
            minScore?: number | undefined;
            maxDistance?: number | undefined;
            minFaces?: number | undefined;
        } | undefined;
        ocr?: {
            enabled?: boolean | undefined;
            modelName?: string | undefined;
            maxResolution?: number | undefined;
            minDetectionScore?: number | undefined;
            minRecognitionScore?: number | undefined;
        } | undefined;
    } | undefined;
    map?: {
        enabled?: boolean | undefined;
        lightStyle?: string | undefined;
        darkStyle?: string | undefined;
    } | undefined;
    reverseGeocoding?: {
        enabled?: boolean | undefined;
    } | undefined;
    metadata?: {
        faces?: {
            import?: boolean | undefined;
        } | undefined;
    } | undefined;
    oauth?: {
        autoLaunch?: boolean | undefined;
        autoRegister?: boolean | undefined;
        buttonText?: string | undefined;
        clientId?: string | undefined;
        clientSecret?: string | undefined;
        tokenEndpointAuthMethod?: OAuthTokenEndpointAuthMethod | undefined;
        timeout?: number | undefined;
        allowInsecureRequests?: boolean | undefined;
        defaultStorageQuota?: number | null | undefined;
        enabled?: boolean | undefined;
        issuerUrl?: string | undefined;
        accountManagementUrl?: string | undefined;
        scope?: string | undefined;
        prompt?: string | undefined;
        endSessionEndpoint?: string | undefined;
        signingAlgorithm?: string | undefined;
        profileSigningAlgorithm?: string | undefined;
        storageLabelClaim?: string | undefined;
        storageQuotaClaim?: string | undefined;
        roleClaim?: string | undefined;
        mobileOverrideEnabled?: boolean | undefined;
        mobileRedirectUri?: string | undefined;
    } | undefined;
    passkey?: {
        enabled?: boolean | undefined;
        domain?: string | null | undefined;
        additionalDomains?: string[] | undefined;
    } | undefined;
    passwordLogin?: {
        enabled?: boolean | undefined;
    } | undefined;
    storageTemplate?: {
        enabled?: boolean | undefined;
        hashVerificationEnabled?: boolean | undefined;
        template?: string | undefined;
    } | undefined;
    image?: {
        thumbnail?: {
            format?: ImageFormat | undefined;
            quality?: number | undefined;
            size?: number | undefined;
            progressive?: boolean | undefined;
        } | undefined;
        preview?: {
            format?: ImageFormat | undefined;
            quality?: number | undefined;
            size?: number | undefined;
            progressive?: boolean | undefined;
        } | undefined;
        fullsize?: {
            enabled?: boolean | undefined;
            format?: ImageFormat | undefined;
            quality?: number | undefined;
            progressive?: boolean | undefined;
        } | undefined;
        colorspace?: Colorspace | undefined;
        extractEmbedded?: boolean | undefined;
    } | undefined;
    newVersionCheck?: {
        enabled?: boolean | undefined;
        channel?: ReleaseChannel | undefined;
    } | undefined;
    nightlyTasks?: {
        startTime?: string | undefined;
        databaseCleanup?: boolean | undefined;
        missingThumbnails?: boolean | undefined;
        clusterNewFaces?: boolean | undefined;
        generateMemories?: boolean | undefined;
        syncQuotaUsage?: boolean | undefined;
    } | undefined;
    trash?: {
        enabled?: boolean | undefined;
        days?: number | undefined;
    } | undefined;
    theme?: {
        customCss?: string | undefined;
    } | undefined;
    library?: {
        scan?: {
            enabled?: boolean | undefined;
            cronExpression?: string | undefined;
        } | undefined;
        watch?: {
            enabled?: boolean | undefined;
        } | undefined;
    } | undefined;
    notifications?: {
        smtp?: {
            enabled?: boolean | undefined;
            from?: string | undefined;
            replyTo?: string | undefined;
            transport?: {
                ignoreCert?: boolean | undefined;
                host?: string | undefined;
                port?: number | undefined;
                secure?: boolean | undefined;
                username?: string | undefined;
                password?: string | undefined;
            } | undefined;
        } | undefined;
    } | undefined;
    templates?: {
        email?: {
            welcomeTemplate?: string | undefined;
            albumInviteTemplate?: string | undefined;
            albumUpdateTemplate?: string | undefined;
        } | undefined;
    } | undefined;
    server?: {
        externalDomain?: string | undefined;
        loginPageMessage?: string | undefined;
        publicUsers?: boolean | undefined;
    } | undefined;
    user?: {
        deleteDelay?: number | undefined;
    } | undefined;
}, unknown>>, false>;
export declare class UserConfigDto extends UserConfigDto_base {
}
declare const PublicConfigDto_base: import("nestjs-zod").ZodDto<z.ZodType<{
    backup?: {
        database?: {
            enabled?: boolean | undefined;
            cronExpression?: string | undefined;
            keepLastAmount?: number | undefined;
        } | undefined;
        beta?: boolean | undefined;
    } | undefined;
    ffmpeg?: {
        crf?: number | undefined;
        threads?: number | undefined;
        preset?: string | undefined;
        targetVideoCodec?: VideoCodec | undefined;
        acceptedVideoCodecs?: VideoCodec[] | undefined;
        targetAudioCodec?: AudioCodec | undefined;
        acceptedAudioCodecs?: AudioCodec[] | undefined;
        acceptedContainers?: VideoContainer[] | undefined;
        targetResolution?: string | undefined;
        maxBitrate?: string | undefined;
        bframes?: number | undefined;
        refs?: number | undefined;
        gopSize?: number | undefined;
        temporalAQ?: boolean | undefined;
        cqMode?: CQMode | undefined;
        twoPass?: boolean | undefined;
        preferredHwDevice?: string | undefined;
        transcode?: TranscodePolicy | undefined;
        accel?: TranscodeHardwareAcceleration | undefined;
        accelDecode?: boolean | undefined;
        tonemap?: ToneMapping | undefined;
        realtime?: {
            enabled?: boolean | undefined;
            videoCodecs?: VideoCodec[] | undefined;
            resolutions?: HlsVideoResolution[] | undefined;
        } | undefined;
    } | undefined;
    integrityChecks?: {
        missingFiles?: {
            enabled?: boolean | undefined;
            cronExpression?: string | undefined;
        } | undefined;
        untrackedFiles?: {
            enabled?: boolean | undefined;
            cronExpression?: string | undefined;
        } | undefined;
        checksumFiles?: {
            enabled?: boolean | undefined;
            cronExpression?: string | undefined;
            timeLimit?: number | undefined;
            percentageLimit?: number | undefined;
        } | undefined;
    } | undefined;
    job?: {
        thumbnailGeneration?: {
            concurrency?: number | undefined;
        } | undefined;
        metadataExtraction?: {
            concurrency?: number | undefined;
        } | undefined;
        videoConversion?: {
            concurrency?: number | undefined;
        } | undefined;
        faceDetection?: {
            concurrency?: number | undefined;
        } | undefined;
        smartSearch?: {
            concurrency?: number | undefined;
        } | undefined;
        backgroundTask?: {
            concurrency?: number | undefined;
        } | undefined;
        migration?: {
            concurrency?: number | undefined;
        } | undefined;
        search?: {
            concurrency?: number | undefined;
        } | undefined;
        sidecar?: {
            concurrency?: number | undefined;
        } | undefined;
        library?: {
            concurrency?: number | undefined;
        } | undefined;
        notifications?: {
            concurrency?: number | undefined;
        } | undefined;
        ocr?: {
            concurrency?: number | undefined;
        } | undefined;
        workflow?: {
            concurrency?: number | undefined;
        } | undefined;
        editor?: {
            concurrency?: number | undefined;
        } | undefined;
        integrityCheck?: {
            concurrency?: number | undefined;
        } | undefined;
    } | undefined;
    logging?: {
        enabled?: boolean | undefined;
        level?: LogLevel | undefined;
    } | undefined;
    machineLearning?: {
        enabled?: boolean | undefined;
        urls?: string[] | undefined;
        availabilityChecks?: {
            enabled?: boolean | undefined;
            timeout?: number | undefined;
            interval?: number | undefined;
        } | undefined;
        clip?: {
            enabled?: boolean | undefined;
            modelName?: string | undefined;
        } | undefined;
        duplicateDetection?: {
            enabled?: boolean | undefined;
            maxDistance?: number | undefined;
        } | undefined;
        facialRecognition?: {
            enabled?: boolean | undefined;
            modelName?: string | undefined;
            minScore?: number | undefined;
            maxDistance?: number | undefined;
            minFaces?: number | undefined;
        } | undefined;
        ocr?: {
            enabled?: boolean | undefined;
            modelName?: string | undefined;
            maxResolution?: number | undefined;
            minDetectionScore?: number | undefined;
            minRecognitionScore?: number | undefined;
        } | undefined;
    } | undefined;
    map?: {
        enabled?: boolean | undefined;
        lightStyle?: string | undefined;
        darkStyle?: string | undefined;
    } | undefined;
    reverseGeocoding?: {
        enabled?: boolean | undefined;
    } | undefined;
    metadata?: {
        faces?: {
            import?: boolean | undefined;
        } | undefined;
    } | undefined;
    oauth?: {
        autoLaunch?: boolean | undefined;
        autoRegister?: boolean | undefined;
        buttonText?: string | undefined;
        clientId?: string | undefined;
        clientSecret?: string | undefined;
        tokenEndpointAuthMethod?: OAuthTokenEndpointAuthMethod | undefined;
        timeout?: number | undefined;
        allowInsecureRequests?: boolean | undefined;
        defaultStorageQuota?: number | null | undefined;
        enabled?: boolean | undefined;
        issuerUrl?: string | undefined;
        accountManagementUrl?: string | undefined;
        scope?: string | undefined;
        prompt?: string | undefined;
        endSessionEndpoint?: string | undefined;
        signingAlgorithm?: string | undefined;
        profileSigningAlgorithm?: string | undefined;
        storageLabelClaim?: string | undefined;
        storageQuotaClaim?: string | undefined;
        roleClaim?: string | undefined;
        mobileOverrideEnabled?: boolean | undefined;
        mobileRedirectUri?: string | undefined;
    } | undefined;
    passkey?: {
        enabled?: boolean | undefined;
        domain?: string | null | undefined;
        additionalDomains?: string[] | undefined;
    } | undefined;
    passwordLogin?: {
        enabled?: boolean | undefined;
    } | undefined;
    storageTemplate?: {
        enabled?: boolean | undefined;
        hashVerificationEnabled?: boolean | undefined;
        template?: string | undefined;
    } | undefined;
    image?: {
        thumbnail?: {
            format?: ImageFormat | undefined;
            quality?: number | undefined;
            size?: number | undefined;
            progressive?: boolean | undefined;
        } | undefined;
        preview?: {
            format?: ImageFormat | undefined;
            quality?: number | undefined;
            size?: number | undefined;
            progressive?: boolean | undefined;
        } | undefined;
        fullsize?: {
            enabled?: boolean | undefined;
            format?: ImageFormat | undefined;
            quality?: number | undefined;
            progressive?: boolean | undefined;
        } | undefined;
        colorspace?: Colorspace | undefined;
        extractEmbedded?: boolean | undefined;
    } | undefined;
    newVersionCheck?: {
        enabled?: boolean | undefined;
        channel?: ReleaseChannel | undefined;
    } | undefined;
    nightlyTasks?: {
        startTime?: string | undefined;
        databaseCleanup?: boolean | undefined;
        missingThumbnails?: boolean | undefined;
        clusterNewFaces?: boolean | undefined;
        generateMemories?: boolean | undefined;
        syncQuotaUsage?: boolean | undefined;
    } | undefined;
    trash?: {
        enabled?: boolean | undefined;
        days?: number | undefined;
    } | undefined;
    theme?: {
        customCss?: string | undefined;
    } | undefined;
    library?: {
        scan?: {
            enabled?: boolean | undefined;
            cronExpression?: string | undefined;
        } | undefined;
        watch?: {
            enabled?: boolean | undefined;
        } | undefined;
    } | undefined;
    notifications?: {
        smtp?: {
            enabled?: boolean | undefined;
            from?: string | undefined;
            replyTo?: string | undefined;
            transport?: {
                ignoreCert?: boolean | undefined;
                host?: string | undefined;
                port?: number | undefined;
                secure?: boolean | undefined;
                username?: string | undefined;
                password?: string | undefined;
            } | undefined;
        } | undefined;
    } | undefined;
    templates?: {
        email?: {
            welcomeTemplate?: string | undefined;
            albumInviteTemplate?: string | undefined;
            albumUpdateTemplate?: string | undefined;
        } | undefined;
    } | undefined;
    server?: {
        externalDomain?: string | undefined;
        loginPageMessage?: string | undefined;
        publicUsers?: boolean | undefined;
    } | undefined;
    user?: {
        deleteDelay?: number | undefined;
    } | undefined;
}, unknown, z.z.core.$ZodTypeInternals<{
    backup?: {
        database?: {
            enabled?: boolean | undefined;
            cronExpression?: string | undefined;
            keepLastAmount?: number | undefined;
        } | undefined;
        beta?: boolean | undefined;
    } | undefined;
    ffmpeg?: {
        crf?: number | undefined;
        threads?: number | undefined;
        preset?: string | undefined;
        targetVideoCodec?: VideoCodec | undefined;
        acceptedVideoCodecs?: VideoCodec[] | undefined;
        targetAudioCodec?: AudioCodec | undefined;
        acceptedAudioCodecs?: AudioCodec[] | undefined;
        acceptedContainers?: VideoContainer[] | undefined;
        targetResolution?: string | undefined;
        maxBitrate?: string | undefined;
        bframes?: number | undefined;
        refs?: number | undefined;
        gopSize?: number | undefined;
        temporalAQ?: boolean | undefined;
        cqMode?: CQMode | undefined;
        twoPass?: boolean | undefined;
        preferredHwDevice?: string | undefined;
        transcode?: TranscodePolicy | undefined;
        accel?: TranscodeHardwareAcceleration | undefined;
        accelDecode?: boolean | undefined;
        tonemap?: ToneMapping | undefined;
        realtime?: {
            enabled?: boolean | undefined;
            videoCodecs?: VideoCodec[] | undefined;
            resolutions?: HlsVideoResolution[] | undefined;
        } | undefined;
    } | undefined;
    integrityChecks?: {
        missingFiles?: {
            enabled?: boolean | undefined;
            cronExpression?: string | undefined;
        } | undefined;
        untrackedFiles?: {
            enabled?: boolean | undefined;
            cronExpression?: string | undefined;
        } | undefined;
        checksumFiles?: {
            enabled?: boolean | undefined;
            cronExpression?: string | undefined;
            timeLimit?: number | undefined;
            percentageLimit?: number | undefined;
        } | undefined;
    } | undefined;
    job?: {
        thumbnailGeneration?: {
            concurrency?: number | undefined;
        } | undefined;
        metadataExtraction?: {
            concurrency?: number | undefined;
        } | undefined;
        videoConversion?: {
            concurrency?: number | undefined;
        } | undefined;
        faceDetection?: {
            concurrency?: number | undefined;
        } | undefined;
        smartSearch?: {
            concurrency?: number | undefined;
        } | undefined;
        backgroundTask?: {
            concurrency?: number | undefined;
        } | undefined;
        migration?: {
            concurrency?: number | undefined;
        } | undefined;
        search?: {
            concurrency?: number | undefined;
        } | undefined;
        sidecar?: {
            concurrency?: number | undefined;
        } | undefined;
        library?: {
            concurrency?: number | undefined;
        } | undefined;
        notifications?: {
            concurrency?: number | undefined;
        } | undefined;
        ocr?: {
            concurrency?: number | undefined;
        } | undefined;
        workflow?: {
            concurrency?: number | undefined;
        } | undefined;
        editor?: {
            concurrency?: number | undefined;
        } | undefined;
        integrityCheck?: {
            concurrency?: number | undefined;
        } | undefined;
    } | undefined;
    logging?: {
        enabled?: boolean | undefined;
        level?: LogLevel | undefined;
    } | undefined;
    machineLearning?: {
        enabled?: boolean | undefined;
        urls?: string[] | undefined;
        availabilityChecks?: {
            enabled?: boolean | undefined;
            timeout?: number | undefined;
            interval?: number | undefined;
        } | undefined;
        clip?: {
            enabled?: boolean | undefined;
            modelName?: string | undefined;
        } | undefined;
        duplicateDetection?: {
            enabled?: boolean | undefined;
            maxDistance?: number | undefined;
        } | undefined;
        facialRecognition?: {
            enabled?: boolean | undefined;
            modelName?: string | undefined;
            minScore?: number | undefined;
            maxDistance?: number | undefined;
            minFaces?: number | undefined;
        } | undefined;
        ocr?: {
            enabled?: boolean | undefined;
            modelName?: string | undefined;
            maxResolution?: number | undefined;
            minDetectionScore?: number | undefined;
            minRecognitionScore?: number | undefined;
        } | undefined;
    } | undefined;
    map?: {
        enabled?: boolean | undefined;
        lightStyle?: string | undefined;
        darkStyle?: string | undefined;
    } | undefined;
    reverseGeocoding?: {
        enabled?: boolean | undefined;
    } | undefined;
    metadata?: {
        faces?: {
            import?: boolean | undefined;
        } | undefined;
    } | undefined;
    oauth?: {
        autoLaunch?: boolean | undefined;
        autoRegister?: boolean | undefined;
        buttonText?: string | undefined;
        clientId?: string | undefined;
        clientSecret?: string | undefined;
        tokenEndpointAuthMethod?: OAuthTokenEndpointAuthMethod | undefined;
        timeout?: number | undefined;
        allowInsecureRequests?: boolean | undefined;
        defaultStorageQuota?: number | null | undefined;
        enabled?: boolean | undefined;
        issuerUrl?: string | undefined;
        accountManagementUrl?: string | undefined;
        scope?: string | undefined;
        prompt?: string | undefined;
        endSessionEndpoint?: string | undefined;
        signingAlgorithm?: string | undefined;
        profileSigningAlgorithm?: string | undefined;
        storageLabelClaim?: string | undefined;
        storageQuotaClaim?: string | undefined;
        roleClaim?: string | undefined;
        mobileOverrideEnabled?: boolean | undefined;
        mobileRedirectUri?: string | undefined;
    } | undefined;
    passkey?: {
        enabled?: boolean | undefined;
        domain?: string | null | undefined;
        additionalDomains?: string[] | undefined;
    } | undefined;
    passwordLogin?: {
        enabled?: boolean | undefined;
    } | undefined;
    storageTemplate?: {
        enabled?: boolean | undefined;
        hashVerificationEnabled?: boolean | undefined;
        template?: string | undefined;
    } | undefined;
    image?: {
        thumbnail?: {
            format?: ImageFormat | undefined;
            quality?: number | undefined;
            size?: number | undefined;
            progressive?: boolean | undefined;
        } | undefined;
        preview?: {
            format?: ImageFormat | undefined;
            quality?: number | undefined;
            size?: number | undefined;
            progressive?: boolean | undefined;
        } | undefined;
        fullsize?: {
            enabled?: boolean | undefined;
            format?: ImageFormat | undefined;
            quality?: number | undefined;
            progressive?: boolean | undefined;
        } | undefined;
        colorspace?: Colorspace | undefined;
        extractEmbedded?: boolean | undefined;
    } | undefined;
    newVersionCheck?: {
        enabled?: boolean | undefined;
        channel?: ReleaseChannel | undefined;
    } | undefined;
    nightlyTasks?: {
        startTime?: string | undefined;
        databaseCleanup?: boolean | undefined;
        missingThumbnails?: boolean | undefined;
        clusterNewFaces?: boolean | undefined;
        generateMemories?: boolean | undefined;
        syncQuotaUsage?: boolean | undefined;
    } | undefined;
    trash?: {
        enabled?: boolean | undefined;
        days?: number | undefined;
    } | undefined;
    theme?: {
        customCss?: string | undefined;
    } | undefined;
    library?: {
        scan?: {
            enabled?: boolean | undefined;
            cronExpression?: string | undefined;
        } | undefined;
        watch?: {
            enabled?: boolean | undefined;
        } | undefined;
    } | undefined;
    notifications?: {
        smtp?: {
            enabled?: boolean | undefined;
            from?: string | undefined;
            replyTo?: string | undefined;
            transport?: {
                ignoreCert?: boolean | undefined;
                host?: string | undefined;
                port?: number | undefined;
                secure?: boolean | undefined;
                username?: string | undefined;
                password?: string | undefined;
            } | undefined;
        } | undefined;
    } | undefined;
    templates?: {
        email?: {
            welcomeTemplate?: string | undefined;
            albumInviteTemplate?: string | undefined;
            albumUpdateTemplate?: string | undefined;
        } | undefined;
    } | undefined;
    server?: {
        externalDomain?: string | undefined;
        loginPageMessage?: string | undefined;
        publicUsers?: boolean | undefined;
    } | undefined;
    user?: {
        deleteDelay?: number | undefined;
    } | undefined;
}, unknown>>, false>;
export declare class PublicConfigDto extends PublicConfigDto_base {
}
declare const ConfigFFmpegDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    crf: z.z.ZodCoercedNumber<unknown>;
    threads: z.z.ZodCoercedNumber<unknown>;
    preset: z.ZodString;
    targetVideoCodec: z.ZodEnum<typeof VideoCodec>;
    acceptedVideoCodecs: z.ZodArray<z.ZodEnum<typeof VideoCodec>>;
    targetAudioCodec: z.ZodEnum<typeof AudioCodec>;
    acceptedAudioCodecs: z.ZodArray<z.ZodEnum<typeof AudioCodec>>;
    acceptedContainers: z.ZodArray<z.ZodEnum<typeof VideoContainer>>;
    targetResolution: z.ZodString;
    maxBitrate: z.ZodString;
    bframes: z.z.ZodCoercedNumber<unknown>;
    refs: z.z.ZodCoercedNumber<unknown>;
    gopSize: z.z.ZodCoercedNumber<unknown>;
    temporalAQ: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
    cqMode: z.ZodEnum<typeof CQMode>;
    twoPass: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
    preferredHwDevice: z.ZodString;
    transcode: z.ZodEnum<typeof TranscodePolicy>;
    accel: z.ZodEnum<typeof TranscodeHardwareAcceleration>;
    accelDecode: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
    tonemap: z.ZodEnum<typeof ToneMapping>;
    realtime: z.ZodObject<{
        enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        videoCodecs: z.ZodArray<z.ZodEnum<typeof VideoCodec>>;
        resolutions: z.ZodArray<z.ZodEnum<typeof HlsVideoResolution>>;
    }, z.z.core.$strip>;
}, z.z.core.$strip>, false>;
export declare class ConfigFFmpegDto extends ConfigFFmpegDto_base {
}
declare const ConfigSmtpDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    enabled: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
    from: z.ZodString;
    replyTo: z.ZodString;
    transport: z.ZodObject<{
        ignoreCert: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        host: z.ZodString;
        port: z.ZodInt;
        secure: z.ZodNonOptional<z.ZodPreprocess<z.ZodBoolean>>;
        username: z.ZodString;
        password: z.ZodString;
    }, z.z.core.$strip>;
}, z.z.core.$strip>, false>;
export declare class ConfigSmtpDto extends ConfigSmtpDto_base {
}
declare const ConfigTemplateStorageOptionDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    yearOptions: z.ZodArray<z.ZodString>;
    monthOptions: z.ZodArray<z.ZodString>;
    weekOptions: z.ZodArray<z.ZodString>;
    dayOptions: z.ZodArray<z.ZodString>;
    hourOptions: z.ZodArray<z.ZodString>;
    minuteOptions: z.ZodArray<z.ZodString>;
    secondOptions: z.ZodArray<z.ZodString>;
    presetOptions: z.ZodArray<z.ZodString>;
}, z.z.core.$strip>, false>;
export declare class ConfigTemplateStorageOptionDto extends ConfigTemplateStorageOptionDto_base {
}
export { AdminConfigDto as SystemConfigDto, ConfigSmtpDto as SystemConfigSmtpDto };
export declare function mapAdminConfig(config: SystemConfig): AdminConfigDto;
export declare function mapUserConfig(config: SystemConfig): UserConfigDto;
export declare function mapPublicConfig(config: SystemConfig): PublicConfigDto;
export declare const defaults: Readonly<{
    backup: {
        database: {
            enabled: boolean;
            cronExpression: string;
            keepLastAmount: number;
        };
        beta?: boolean | undefined;
    };
    ffmpeg: {
        crf: number;
        threads: number;
        preset: string;
        targetVideoCodec: VideoCodec;
        acceptedVideoCodecs: VideoCodec[];
        targetAudioCodec: AudioCodec;
        acceptedAudioCodecs: AudioCodec[];
        acceptedContainers: VideoContainer[];
        targetResolution: string;
        maxBitrate: string;
        bframes: number;
        refs: number;
        gopSize: number;
        temporalAQ: boolean;
        cqMode: CQMode;
        twoPass: boolean;
        preferredHwDevice: string;
        transcode: TranscodePolicy;
        accel: TranscodeHardwareAcceleration;
        accelDecode: boolean;
        tonemap: ToneMapping;
        realtime: {
            enabled: boolean;
            videoCodecs: VideoCodec[];
            resolutions: HlsVideoResolution[];
        };
    };
    integrityChecks: {
        missingFiles: {
            enabled: boolean;
            cronExpression: string;
        };
        untrackedFiles: {
            enabled: boolean;
            cronExpression: string;
        };
        checksumFiles: {
            enabled: boolean;
            cronExpression: string;
            timeLimit: number;
            percentageLimit: number;
        };
    };
    job: {
        thumbnailGeneration: {
            concurrency: number;
        };
        metadataExtraction: {
            concurrency: number;
        };
        videoConversion: {
            concurrency: number;
        };
        faceDetection: {
            concurrency: number;
        };
        smartSearch: {
            concurrency: number;
        };
        backgroundTask: {
            concurrency: number;
        };
        migration: {
            concurrency: number;
        };
        search: {
            concurrency: number;
        };
        sidecar: {
            concurrency: number;
        };
        library: {
            concurrency: number;
        };
        notifications: {
            concurrency: number;
        };
        ocr: {
            concurrency: number;
        };
        workflow: {
            concurrency: number;
        };
        editor: {
            concurrency: number;
        };
        integrityCheck: {
            concurrency: number;
        };
    };
    logging: {
        enabled: boolean;
        level: LogLevel;
    };
    machineLearning: {
        enabled: boolean;
        urls: string[];
        availabilityChecks: {
            enabled: boolean;
            timeout: number;
            interval: number;
        };
        clip: {
            enabled: boolean;
            modelName: string;
        };
        duplicateDetection: {
            enabled: boolean;
            maxDistance: number;
        };
        facialRecognition: {
            enabled: boolean;
            modelName: string;
            minScore: number;
            maxDistance: number;
            minFaces: number;
        };
        ocr: {
            enabled: boolean;
            modelName: string;
            maxResolution: number;
            minDetectionScore: number;
            minRecognitionScore: number;
        };
    };
    map: {
        enabled: boolean;
        lightStyle: string;
        darkStyle: string;
    };
    reverseGeocoding: {
        enabled: boolean;
    };
    metadata: {
        faces: {
            import: boolean;
        };
    };
    oauth: {
        autoLaunch: boolean;
        autoRegister: boolean;
        buttonText: string;
        clientId: string;
        clientSecret: string;
        tokenEndpointAuthMethod: OAuthTokenEndpointAuthMethod;
        timeout: number;
        allowInsecureRequests: boolean;
        defaultStorageQuota: number | null;
        enabled: boolean;
        issuerUrl: string;
        accountManagementUrl: string;
        scope: string;
        prompt: string;
        endSessionEndpoint: string;
        signingAlgorithm: string;
        profileSigningAlgorithm: string;
        storageLabelClaim: string;
        storageQuotaClaim: string;
        roleClaim: string;
        mobileOverrideEnabled: boolean;
        mobileRedirectUri: string;
    };
    passkey: {
        enabled: boolean;
        domain: string | null;
        additionalDomains: string[];
    };
    passwordLogin: {
        enabled: boolean;
    };
    storageTemplate: {
        enabled: boolean;
        hashVerificationEnabled: boolean;
        template: string;
    };
    image: {
        thumbnail: {
            format: ImageFormat;
            quality: number;
            size: number;
            progressive?: boolean | undefined;
        };
        preview: {
            format: ImageFormat;
            quality: number;
            size: number;
            progressive?: boolean | undefined;
        };
        fullsize: {
            enabled: boolean;
            format: ImageFormat;
            quality: number;
            progressive?: boolean | undefined;
        };
        colorspace: Colorspace;
        extractEmbedded: boolean;
    };
    newVersionCheck: {
        enabled: boolean;
        channel: ReleaseChannel;
    };
    nightlyTasks: {
        startTime: string;
        databaseCleanup: boolean;
        missingThumbnails: boolean;
        clusterNewFaces: boolean;
        generateMemories: boolean;
        syncQuotaUsage: boolean;
    };
    trash: {
        enabled: boolean;
        days: number;
    };
    theme: {
        customCss: string;
    };
    library: {
        scan: {
            enabled: boolean;
            cronExpression: string;
        };
        watch: {
            enabled: boolean;
        };
    };
    notifications: {
        smtp: {
            enabled: boolean;
            from: string;
            replyTo: string;
            transport: {
                ignoreCert: boolean;
                host: string;
                port: number;
                secure: boolean;
                username: string;
                password: string;
            };
        };
    };
    templates: {
        email: {
            welcomeTemplate: string;
            albumInviteTemplate: string;
            albumUpdateTemplate: string;
        };
    };
    server: {
        externalDomain: string;
        loginPageMessage: string;
        publicUsers: boolean;
    };
    user: {
        deleteDelay: number;
    };
}>;
