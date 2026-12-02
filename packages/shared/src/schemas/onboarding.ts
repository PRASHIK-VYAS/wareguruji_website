import { z } from 'zod';

export const JoinSchoolSchema = z.object({
  schoolName: z.string().min(2).max(200),
  udiseCode: z.string().optional(),
  districtId: z.string().uuid(),
  talukaId: z.string().uuid(),
  villageName: z.string().min(2).max(120),
  principalName: z.string().min(2).max(120),
  teacherName: z.string().min(2).max(120),
  mobile: z
    .string()
    .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile'),
  email: z.string().email().optional().or(z.literal('')),
  studentCount: z.coerce.number().int().min(1).max(10000),
  teacherCount: z.coerce.number().int().min(1).max(500),
  photoKeys: z.array(z.string()).min(2).max(4),
  consentConfirmed: z.literal(true),
  idempotencyKey: z.string().uuid(),
});

export type JoinSchoolInput = z.infer<typeof JoinSchoolSchema>;

export const OtpRequestSchema = z.object({
  mobile: z.string().regex(/^[6-9]\d{9}$/),
  purpose: z.enum(['LOGIN', 'JOIN']).default('LOGIN'),
});

export const OtpVerifySchema = z.object({
  mobile: z.string().regex(/^[6-9]\d{9}$/),
  code: z.string().length(6),
  purpose: z.enum(['LOGIN', 'JOIN']).default('LOGIN'),
});

export const PasswordLoginSchema = z.object({
  mobile: z.string().regex(/^[6-9]\d{9}$/),
  password: z.string().min(6),
  roleGroup: z.enum(['ADMIN', 'SCHOOL', 'COMPANY', 'VISITOR']).default('VISITOR'),
});

export const SignupSchema = z.object({
  name: z.string().min(2).max(120),
  mobile: z.string().regex(/^[6-9]\d{9}$/),
  email: z.string().email().optional().or(z.literal('')),
  password: z.string().min(6),
  roleGroup: z.enum(['SCHOOL', 'COMPANY', 'VISITOR']).default('VISITOR'),
});
