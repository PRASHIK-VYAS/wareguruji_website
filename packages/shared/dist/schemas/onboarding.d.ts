import { z } from 'zod';
export declare const JoinSchoolSchema: z.ZodObject<{
    schoolName: z.ZodString;
    udiseCode: z.ZodOptional<z.ZodString>;
    districtId: z.ZodString;
    talukaId: z.ZodString;
    villageName: z.ZodString;
    principalName: z.ZodString;
    teacherName: z.ZodString;
    mobile: z.ZodString;
    email: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
    studentCount: z.ZodNumber;
    teacherCount: z.ZodNumber;
    photoKeys: z.ZodArray<z.ZodString, "many">;
    consentConfirmed: z.ZodLiteral<true>;
    idempotencyKey: z.ZodString;
}, "strip", z.ZodTypeAny, {
    schoolName: string;
    districtId: string;
    talukaId: string;
    villageName: string;
    principalName: string;
    teacherName: string;
    mobile: string;
    studentCount: number;
    teacherCount: number;
    photoKeys: string[];
    consentConfirmed: true;
    idempotencyKey: string;
    udiseCode?: string | undefined;
    email?: string | undefined;
}, {
    schoolName: string;
    districtId: string;
    talukaId: string;
    villageName: string;
    principalName: string;
    teacherName: string;
    mobile: string;
    studentCount: number;
    teacherCount: number;
    photoKeys: string[];
    consentConfirmed: true;
    idempotencyKey: string;
    udiseCode?: string | undefined;
    email?: string | undefined;
}>;
export type JoinSchoolInput = z.infer<typeof JoinSchoolSchema>;
export declare const OtpRequestSchema: z.ZodObject<{
    mobile: z.ZodString;
    purpose: z.ZodDefault<z.ZodEnum<["LOGIN", "JOIN"]>>;
}, "strip", z.ZodTypeAny, {
    mobile: string;
    purpose: "LOGIN" | "JOIN";
}, {
    mobile: string;
    purpose?: "LOGIN" | "JOIN" | undefined;
}>;
export declare const OtpVerifySchema: z.ZodObject<{
    mobile: z.ZodString;
    code: z.ZodString;
    purpose: z.ZodDefault<z.ZodEnum<["LOGIN", "JOIN"]>>;
}, "strip", z.ZodTypeAny, {
    code: string;
    mobile: string;
    purpose: "LOGIN" | "JOIN";
}, {
    code: string;
    mobile: string;
    purpose?: "LOGIN" | "JOIN" | undefined;
}>;
export declare const PasswordLoginSchema: z.ZodObject<{
    mobile: z.ZodString;
    password: z.ZodString;
    roleGroup: z.ZodDefault<z.ZodEnum<["ADMIN", "SCHOOL", "COMPANY", "VISITOR"]>>;
}, "strip", z.ZodTypeAny, {
    mobile: string;
    password: string;
    roleGroup: "VISITOR" | "ADMIN" | "SCHOOL" | "COMPANY";
}, {
    mobile: string;
    password: string;
    roleGroup?: "VISITOR" | "ADMIN" | "SCHOOL" | "COMPANY" | undefined;
}>;
export declare const SignupSchema: z.ZodObject<{
    name: z.ZodString;
    mobile: z.ZodString;
    email: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
    password: z.ZodString;
    roleGroup: z.ZodDefault<z.ZodEnum<["SCHOOL", "COMPANY", "VISITOR"]>>;
}, "strip", z.ZodTypeAny, {
    mobile: string;
    password: string;
    roleGroup: "VISITOR" | "SCHOOL" | "COMPANY";
    name: string;
    email?: string | undefined;
}, {
    mobile: string;
    password: string;
    name: string;
    email?: string | undefined;
    roleGroup?: "VISITOR" | "SCHOOL" | "COMPANY" | undefined;
}>;
//# sourceMappingURL=onboarding.d.ts.map