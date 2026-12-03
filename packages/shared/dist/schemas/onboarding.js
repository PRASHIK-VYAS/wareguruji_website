"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SignupSchema = exports.PasswordLoginSchema = exports.OtpVerifySchema = exports.OtpRequestSchema = exports.JoinSchoolSchema = void 0;
const zod_1 = require("zod");
exports.JoinSchoolSchema = zod_1.z.object({
    schoolName: zod_1.z.string().min(2).max(200),
    udiseCode: zod_1.z.string().optional(),
    districtId: zod_1.z.string().uuid(),
    talukaId: zod_1.z.string().uuid(),
    villageName: zod_1.z.string().min(2).max(120),
    principalName: zod_1.z.string().min(2).max(120),
    teacherName: zod_1.z.string().min(2).max(120),
    mobile: zod_1.z
        .string()
        .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile'),
    email: zod_1.z.string().email().optional().or(zod_1.z.literal('')),
    studentCount: zod_1.z.coerce.number().int().min(1).max(10000),
    teacherCount: zod_1.z.coerce.number().int().min(1).max(500),
    photoKeys: zod_1.z.array(zod_1.z.string()).min(2).max(4),
    consentConfirmed: zod_1.z.literal(true),
    idempotencyKey: zod_1.z.string().uuid(),
});
exports.OtpRequestSchema = zod_1.z.object({
    mobile: zod_1.z.string().regex(/^[6-9]\d{9}$/),
    purpose: zod_1.z.enum(['LOGIN', 'JOIN']).default('LOGIN'),
});
exports.OtpVerifySchema = zod_1.z.object({
    mobile: zod_1.z.string().regex(/^[6-9]\d{9}$/),
    code: zod_1.z.string().length(6),
    purpose: zod_1.z.enum(['LOGIN', 'JOIN']).default('LOGIN'),
});
exports.PasswordLoginSchema = zod_1.z.object({
    mobile: zod_1.z.string().regex(/^[6-9]\d{9}$/),
    password: zod_1.z.string().min(6),
    roleGroup: zod_1.z.enum(['ADMIN', 'SCHOOL', 'COMPANY', 'VISITOR']).default('VISITOR'),
});
exports.SignupSchema = zod_1.z.object({
    name: zod_1.z.string().min(2).max(120),
    mobile: zod_1.z.string().regex(/^[6-9]\d{9}$/),
    email: zod_1.z.string().email().optional().or(zod_1.z.literal('')),
    password: zod_1.z.string().min(6),
    roleGroup: zod_1.z.enum(['SCHOOL', 'COMPANY', 'VISITOR']).default('VISITOR'),
});
//# sourceMappingURL=onboarding.js.map