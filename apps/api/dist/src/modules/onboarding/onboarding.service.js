"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OnboardingService = void 0;
const common_1 = require("@nestjs/common");
const shared_1 = require("@wareguruji/shared");
const prisma_service_1 = require("../../infra/database/prisma.service");
const slug_1 = require("../../common/utils/slug");
const auth_service_1 = require("../auth/auth.service");
let OnboardingService = class OnboardingService {
    prisma;
    auth;
    constructor(prisma, auth) {
        this.prisma = prisma;
        this.auth = auth;
    }
    async joinSchool(raw) {
        const input = shared_1.JoinSchoolSchema.parse(raw);
        const udiseCode = input.udiseCode && input.udiseCode.length >= 8
            ? input.udiseCode
            : `27${Date.now().toString().slice(-9)}`;
        const existing = await this.prisma.school.findUnique({
            where: { udiseCode },
        });
        if (existing) {
            return { school: existing, alreadyExists: true };
        }
        const baseSlug = (0, slug_1.slugify)(input.schoolName) || `school-${udiseCode}`;
        let slug = baseSlug;
        let i = 1;
        while (await this.prisma.school.findUnique({ where: { slug } })) {
            slug = `${baseSlug}-${i++}`;
        }
        let user = await this.prisma.user.findUnique({ where: { mobile: input.mobile } });
        if (!user) {
            user = await this.prisma.user.create({
                data: {
                    mobile: input.mobile,
                    email: input.email || null,
                    name: input.principalName,
                },
            });
        }
        const school = await this.prisma.school.create({
            data: {
                name: input.schoolName,
                udiseCode,
                slug,
                districtId: input.districtId,
                talukaId: input.talukaId,
                villageName: input.villageName,
                studentCount: input.studentCount,
                teacherCount: input.teacherCount,
                status: 'PENDING',
                currentLevel: 0,
                joinedAt: new Date(),
                publicProfileVisible: false,
                teachers: {
                    create: [
                        { name: input.principalName, roleLabel: 'Principal', userId: user.id },
                        { name: input.teacherName, roleLabel: 'Teacher' },
                    ],
                },
                photos: {
                    create: input.photoKeys.map((key) => ({
                        url: key,
                        storageKey: key,
                        consentConfirmed: input.consentConfirmed,
                        consentConfirmedBy: user.id,
                        consentAt: new Date(),
                        caption: 'School campus photo',
                    })),
                },
            },
        });
        await this.prisma.userRole.create({
            data: {
                userId: user.id,
                role: 'SCHOOL_PRINCIPAL',
                schoolId: school.id,
            },
        });
        const levels = await this.prisma.level.findMany({ orderBy: { number: 'asc' } });
        if (levels.length) {
            await this.prisma.schoolLevelProgress.createMany({
                data: levels.map((l, idx) => ({
                    schoolId: school.id,
                    levelId: l.id,
                    status: idx === 0 ? 'IN_PROGRESS' : 'LOCKED',
                })),
            });
            await this.prisma.school.update({
                where: { id: school.id },
                data: { currentLevel: 1 },
            });
        }
        const wa = await this.prisma.whatsAppGroup.findFirst({
            where: { OR: [{ districtId: input.districtId }, { districtId: null }] },
            orderBy: { districtId: 'desc' },
        });
        await this.prisma.notification.create({
            data: {
                template: 'NEW_SCHOOL',
                channel: 'EMAIL',
                audience: { type: 'admin' },
                body: { mr: `नवीन शाळा: ${school.name}`, en: `New school: ${school.name}` },
                status: 'QUEUED',
            },
        });
        return {
            school,
            whatsappGroupUrl: wa?.inviteUrl || null,
            next: 'OTP_VERIFY_THEN_ASSESSMENT',
        };
    }
    async resolveWhatsapp(districtId) {
        const wa = await this.prisma.whatsAppGroup.findFirst({
            where: { OR: [{ districtId }, { districtId: null }] },
        });
        if (!wa)
            throw new common_1.BadRequestException('No WhatsApp group configured');
        return wa;
    }
};
exports.OnboardingService = OnboardingService;
exports.OnboardingService = OnboardingService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        auth_service_1.AuthService])
], OnboardingService);
//# sourceMappingURL=onboarding.service.js.map