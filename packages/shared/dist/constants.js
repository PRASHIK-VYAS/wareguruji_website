"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MAX_DOC_UPLOAD_BYTES = exports.MAX_IMAGE_UPLOAD_BYTES = exports.VIDEO_MIME_WHITELIST = exports.DOC_MIME_WHITELIST = exports.IMAGE_MIME_WHITELIST = exports.REFRESH_TOKEN_TTL_DAYS = exports.ACCESS_TOKEN_TTL = exports.DEV_OTP_CODE = exports.OTP_RESEND_COOLDOWN_SECONDS = exports.OTP_MAX_ATTEMPTS = exports.OTP_TTL_SECONDS = exports.LEVEL_COUNT = exports.PILLAR_KEYS = void 0;
exports.PILLAR_KEYS = [
    'inspired_teacher',
    'community',
    'right_pedagogy',
    'school_culture',
    'school_campus',
];
exports.LEVEL_COUNT = 10;
exports.OTP_TTL_SECONDS = 300;
exports.OTP_MAX_ATTEMPTS = 5;
exports.OTP_RESEND_COOLDOWN_SECONDS = 30;
exports.DEV_OTP_CODE = '123456';
exports.ACCESS_TOKEN_TTL = '15m';
exports.REFRESH_TOKEN_TTL_DAYS = 30;
exports.IMAGE_MIME_WHITELIST = ['image/jpeg', 'image/png', 'image/webp'];
exports.DOC_MIME_WHITELIST = ['application/pdf'];
exports.VIDEO_MIME_WHITELIST = ['video/mp4'];
exports.MAX_IMAGE_UPLOAD_BYTES = 8 * 1024 * 1024;
exports.MAX_DOC_UPLOAD_BYTES = 20 * 1024 * 1024;
//# sourceMappingURL=constants.js.map