export declare const PILLAR_KEYS: readonly ["inspired_teacher", "community", "right_pedagogy", "school_culture", "school_campus"];
export type PillarKey = (typeof PILLAR_KEYS)[keyof typeof PILLAR_KEYS] extends never ? (typeof PILLAR_KEYS)[number] : (typeof PILLAR_KEYS)[number];
export declare const LEVEL_COUNT = 10;
export declare const OTP_TTL_SECONDS = 300;
export declare const OTP_MAX_ATTEMPTS = 5;
export declare const OTP_RESEND_COOLDOWN_SECONDS = 30;
export declare const DEV_OTP_CODE = "123456";
export declare const ACCESS_TOKEN_TTL = "15m";
export declare const REFRESH_TOKEN_TTL_DAYS = 30;
export declare const IMAGE_MIME_WHITELIST: readonly ["image/jpeg", "image/png", "image/webp"];
export declare const DOC_MIME_WHITELIST: readonly ["application/pdf"];
export declare const VIDEO_MIME_WHITELIST: readonly ["video/mp4"];
export declare const MAX_IMAGE_UPLOAD_BYTES: number;
export declare const MAX_DOC_UPLOAD_BYTES: number;
//# sourceMappingURL=constants.d.ts.map