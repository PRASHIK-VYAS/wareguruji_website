export const PILLAR_KEYS = [
  'inspired_teacher',
  'community',
  'right_pedagogy',
  'school_culture',
  'school_campus',
] as const;

export type PillarKey = (typeof PILLAR_KEYS)[keyof typeof PILLAR_KEYS] extends never
  ? (typeof PILLAR_KEYS)[number]
  : (typeof PILLAR_KEYS)[number];

export const LEVEL_COUNT = 10;

export const OTP_TTL_SECONDS = 300;
export const OTP_MAX_ATTEMPTS = 5;
export const OTP_RESEND_COOLDOWN_SECONDS = 30;
export const DEV_OTP_CODE = '123456';

export const ACCESS_TOKEN_TTL = '15m';
export const REFRESH_TOKEN_TTL_DAYS = 30;

export const IMAGE_MIME_WHITELIST = ['image/jpeg', 'image/png', 'image/webp'] as const;
export const DOC_MIME_WHITELIST = ['application/pdf'] as const;
export const VIDEO_MIME_WHITELIST = ['video/mp4'] as const;

export const MAX_IMAGE_UPLOAD_BYTES = 8 * 1024 * 1024;
export const MAX_DOC_UPLOAD_BYTES = 20 * 1024 * 1024;
