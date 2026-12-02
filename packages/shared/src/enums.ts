export const Role = {
  SUPER_ADMIN: 'SUPER_ADMIN',
  DISTRICT_COORDINATOR: 'DISTRICT_COORDINATOR',
  CONTENT_EDITOR: 'CONTENT_EDITOR',
  SCHOOL_PRINCIPAL: 'SCHOOL_PRINCIPAL',
  SCHOOL_TEACHER: 'SCHOOL_TEACHER',
  COMPANY_USER: 'COMPANY_USER',
  STUDENT: 'STUDENT',
  VISITOR: 'VISITOR',
} as const;
export type Role = (typeof Role)[keyof typeof Role];

export const SchoolStatus = {
  PENDING: 'PENDING',
  ACTIVE: 'ACTIVE',
  SUSPENDED: 'SUSPENDED',
} as const;
export type SchoolStatus = (typeof SchoolStatus)[keyof typeof SchoolStatus];

export const LevelProgressStatus = {
  LOCKED: 'LOCKED',
  IN_PROGRESS: 'IN_PROGRESS',
  SUBMITTED: 'SUBMITTED',
  APPROVED: 'APPROVED',
  SENT_BACK: 'SENT_BACK',
} as const;
export type LevelProgressStatus =
  (typeof LevelProgressStatus)[keyof typeof LevelProgressStatus];

export const TaskType = {
  ACTION: 'ACTION',
  VIDEO: 'VIDEO',
  DOCUMENT: 'DOCUMENT',
  QUESTIONS: 'QUESTIONS',
  UPLOAD: 'UPLOAD',
} as const;
export type TaskType = (typeof TaskType)[keyof typeof TaskType];

export const AssessmentRound = {
  AT_JOINING: 'AT_JOINING',
  AFTER_LEVEL_5: 'AFTER_LEVEL_5',
  AFTER_LEVEL_10: 'AFTER_LEVEL_10',
} as const;
export type AssessmentRound = (typeof AssessmentRound)[keyof typeof AssessmentRound];

export const ReviewDecision = {
  APPROVED: 'APPROVED',
  SENT_BACK: 'SENT_BACK',
} as const;
export type ReviewDecision = (typeof ReviewDecision)[keyof typeof ReviewDecision];

export const MediaModerationStatus = {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
} as const;
export type MediaModerationStatus =
  (typeof MediaModerationStatus)[keyof typeof MediaModerationStatus];

export const ResourceAudience = {
  PUBLIC: 'PUBLIC',
  MISSION_SCHOOLS: 'MISSION_SCHOOLS',
} as const;
export type ResourceAudience = (typeof ResourceAudience)[keyof typeof ResourceAudience];

export const NotificationChannel = {
  SMS: 'SMS',
  WHATSAPP: 'WHATSAPP',
  EMAIL: 'EMAIL',
} as const;
export type NotificationChannel =
  (typeof NotificationChannel)[keyof typeof NotificationChannel];

export const CsrProjectStage = {
  PROPOSAL: 'PROPOSAL',
  APPROVED: 'APPROVED',
  FUNDS_RELEASED: 'FUNDS_RELEASED',
  WORK_STARTED: 'WORK_STARTED',
  MIDWAY_PHOTOS: 'MIDWAY_PHOTOS',
  COMPLETED: 'COMPLETED',
  REPORT_SENT: 'REPORT_SENT',
} as const;
export type CsrProjectStage = (typeof CsrProjectStage)[keyof typeof CsrProjectStage];

export const Locale = {
  mr: 'mr',
  en: 'en',
  hi: 'hi',
} as const;
export type Locale = (typeof Locale)[keyof typeof Locale];

export const LOCALES = [Locale.mr, Locale.en, Locale.hi] as const;
export const DEFAULT_LOCALE: Locale = Locale.mr;
