"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_LOCALE = exports.LOCALES = exports.Locale = exports.CsrProjectStage = exports.NotificationChannel = exports.ResourceAudience = exports.MediaModerationStatus = exports.ReviewDecision = exports.AssessmentRound = exports.TaskType = exports.LevelProgressStatus = exports.SchoolStatus = exports.Role = void 0;
exports.Role = {
    SUPER_ADMIN: 'SUPER_ADMIN',
    DISTRICT_COORDINATOR: 'DISTRICT_COORDINATOR',
    CONTENT_EDITOR: 'CONTENT_EDITOR',
    SCHOOL_PRINCIPAL: 'SCHOOL_PRINCIPAL',
    SCHOOL_TEACHER: 'SCHOOL_TEACHER',
    COMPANY_USER: 'COMPANY_USER',
    STUDENT: 'STUDENT',
    VISITOR: 'VISITOR',
};
exports.SchoolStatus = {
    PENDING: 'PENDING',
    ACTIVE: 'ACTIVE',
    SUSPENDED: 'SUSPENDED',
};
exports.LevelProgressStatus = {
    LOCKED: 'LOCKED',
    IN_PROGRESS: 'IN_PROGRESS',
    SUBMITTED: 'SUBMITTED',
    APPROVED: 'APPROVED',
    SENT_BACK: 'SENT_BACK',
};
exports.TaskType = {
    ACTION: 'ACTION',
    VIDEO: 'VIDEO',
    DOCUMENT: 'DOCUMENT',
    QUESTIONS: 'QUESTIONS',
    UPLOAD: 'UPLOAD',
};
exports.AssessmentRound = {
    AT_JOINING: 'AT_JOINING',
    AFTER_LEVEL_5: 'AFTER_LEVEL_5',
    AFTER_LEVEL_10: 'AFTER_LEVEL_10',
};
exports.ReviewDecision = {
    APPROVED: 'APPROVED',
    SENT_BACK: 'SENT_BACK',
};
exports.MediaModerationStatus = {
    PENDING: 'PENDING',
    APPROVED: 'APPROVED',
    REJECTED: 'REJECTED',
};
exports.ResourceAudience = {
    PUBLIC: 'PUBLIC',
    MISSION_SCHOOLS: 'MISSION_SCHOOLS',
};
exports.NotificationChannel = {
    SMS: 'SMS',
    WHATSAPP: 'WHATSAPP',
    EMAIL: 'EMAIL',
};
exports.CsrProjectStage = {
    PROPOSAL: 'PROPOSAL',
    APPROVED: 'APPROVED',
    FUNDS_RELEASED: 'FUNDS_RELEASED',
    WORK_STARTED: 'WORK_STARTED',
    MIDWAY_PHOTOS: 'MIDWAY_PHOTOS',
    COMPLETED: 'COMPLETED',
    REPORT_SENT: 'REPORT_SENT',
};
exports.Locale = {
    mr: 'mr',
    en: 'en',
    hi: 'hi',
};
exports.LOCALES = [exports.Locale.mr, exports.Locale.en, exports.Locale.hi];
exports.DEFAULT_LOCALE = exports.Locale.mr;
//# sourceMappingURL=enums.js.map