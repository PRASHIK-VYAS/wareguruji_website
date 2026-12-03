export declare const Role: {
    readonly SUPER_ADMIN: "SUPER_ADMIN";
    readonly DISTRICT_COORDINATOR: "DISTRICT_COORDINATOR";
    readonly CONTENT_EDITOR: "CONTENT_EDITOR";
    readonly SCHOOL_PRINCIPAL: "SCHOOL_PRINCIPAL";
    readonly SCHOOL_TEACHER: "SCHOOL_TEACHER";
    readonly COMPANY_USER: "COMPANY_USER";
    readonly STUDENT: "STUDENT";
    readonly VISITOR: "VISITOR";
};
export type Role = (typeof Role)[keyof typeof Role];
export declare const SchoolStatus: {
    readonly PENDING: "PENDING";
    readonly ACTIVE: "ACTIVE";
    readonly SUSPENDED: "SUSPENDED";
};
export type SchoolStatus = (typeof SchoolStatus)[keyof typeof SchoolStatus];
export declare const LevelProgressStatus: {
    readonly LOCKED: "LOCKED";
    readonly IN_PROGRESS: "IN_PROGRESS";
    readonly SUBMITTED: "SUBMITTED";
    readonly APPROVED: "APPROVED";
    readonly SENT_BACK: "SENT_BACK";
};
export type LevelProgressStatus = (typeof LevelProgressStatus)[keyof typeof LevelProgressStatus];
export declare const TaskType: {
    readonly ACTION: "ACTION";
    readonly VIDEO: "VIDEO";
    readonly DOCUMENT: "DOCUMENT";
    readonly QUESTIONS: "QUESTIONS";
    readonly UPLOAD: "UPLOAD";
};
export type TaskType = (typeof TaskType)[keyof typeof TaskType];
export declare const AssessmentRound: {
    readonly AT_JOINING: "AT_JOINING";
    readonly AFTER_LEVEL_5: "AFTER_LEVEL_5";
    readonly AFTER_LEVEL_10: "AFTER_LEVEL_10";
};
export type AssessmentRound = (typeof AssessmentRound)[keyof typeof AssessmentRound];
export declare const ReviewDecision: {
    readonly APPROVED: "APPROVED";
    readonly SENT_BACK: "SENT_BACK";
};
export type ReviewDecision = (typeof ReviewDecision)[keyof typeof ReviewDecision];
export declare const MediaModerationStatus: {
    readonly PENDING: "PENDING";
    readonly APPROVED: "APPROVED";
    readonly REJECTED: "REJECTED";
};
export type MediaModerationStatus = (typeof MediaModerationStatus)[keyof typeof MediaModerationStatus];
export declare const ResourceAudience: {
    readonly PUBLIC: "PUBLIC";
    readonly MISSION_SCHOOLS: "MISSION_SCHOOLS";
};
export type ResourceAudience = (typeof ResourceAudience)[keyof typeof ResourceAudience];
export declare const NotificationChannel: {
    readonly SMS: "SMS";
    readonly WHATSAPP: "WHATSAPP";
    readonly EMAIL: "EMAIL";
};
export type NotificationChannel = (typeof NotificationChannel)[keyof typeof NotificationChannel];
export declare const CsrProjectStage: {
    readonly PROPOSAL: "PROPOSAL";
    readonly APPROVED: "APPROVED";
    readonly FUNDS_RELEASED: "FUNDS_RELEASED";
    readonly WORK_STARTED: "WORK_STARTED";
    readonly MIDWAY_PHOTOS: "MIDWAY_PHOTOS";
    readonly COMPLETED: "COMPLETED";
    readonly REPORT_SENT: "REPORT_SENT";
};
export type CsrProjectStage = (typeof CsrProjectStage)[keyof typeof CsrProjectStage];
export declare const Locale: {
    readonly mr: "mr";
    readonly en: "en";
    readonly hi: "hi";
};
export type Locale = (typeof Locale)[keyof typeof Locale];
export declare const LOCALES: readonly ["mr", "en", "hi"];
export declare const DEFAULT_LOCALE: Locale;
//# sourceMappingURL=enums.d.ts.map