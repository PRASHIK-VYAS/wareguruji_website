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
exports.SchoolsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../infra/database/prisma.service");
const shared_1 = require("@wareguruji/shared");
let SchoolsService = class SchoolsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async list(filters) {
        const schools = await this.prisma.school.findMany({
            where: {
                deletedAt: null,
                status: { in: ['ACTIVE', 'PENDING'] },
                ...(filters.districtId ? { districtId: filters.districtId } : {}),
                ...(filters.level ? { currentLevel: filters.level } : {}),
            },
            include: {
                district: true,
                taluka: true,
                badges: { include: { badge: true } },
                photos: { where: { consentConfirmed: true }, take: 4 },
            },
            orderBy: { joinedAt: 'desc' },
        });
        return schools.map((s) => ({
            id: s.id,
            name: s.name,
            slug: s.slug,
            villageName: s.villageName,
            currentLevel: s.currentLevel,
            status: s.status,
            studentCount: s.studentCount,
            lat: s.lat,
            lng: s.lng,
            isDemo: s.isDemo,
            district: {
                id: s.district.id,
                name: (0, shared_1.pickLocalized)(s.district.name, (filters.lang || 'mr')),
            },
            taluka: {
                id: s.taluka.id,
                name: (0, shared_1.pickLocalized)(s.taluka.name, (filters.lang || 'mr')),
            },
            photoCount: s.photos.length,
        }));
    }
    async bySlug(slug, lang = 'mr') {
        const s = await this.prisma.school.findFirst({
            where: { slug, deletedAt: null, publicProfileVisible: true },
            include: {
                district: true,
                taluka: true,
                teachers: true,
                badges: { include: { badge: true } },
                certificates: true,
                photos: { where: { consentConfirmed: true } },
                assessmentScores: true,
            },
        });
        if (!s)
            throw new common_1.NotFoundException('School not found');
        return {
            id: s.id,
            name: s.name,
            slug: s.slug,
            villageName: s.villageName,
            currentLevel: s.currentLevel,
            studentCount: s.studentCount,
            teacherCount: s.teacherCount,
            district: (0, shared_1.pickLocalized)(s.district.name, lang),
            taluka: (0, shared_1.pickLocalized)(s.taluka.name, lang),
            teachers: s.teachers.map((t) => ({
                name: t.name,
                roleLabel: t.roleLabel,
                isStar: t.isStar,
            })),
            badges: s.badges.map((b) => ({
                key: b.badge.key,
                name: (0, shared_1.pickLocalized)(b.badge.name, lang),
            })),
            photos: s.photos.map((p) => ({
                url: p.url,
                caption: p.caption || 'Student activity (name withheld)',
            })),
            assessmentScores: s.assessmentScores,
        };
    }
    async mySchool(userId) {
        const role = await this.prisma.userRole.findFirst({
            where: {
                userId,
                role: { in: ['SCHOOL_PRINCIPAL', 'SCHOOL_TEACHER'] },
                schoolId: { not: null },
            },
        });
        if (!role?.schoolId)
            return null;
        return this.prisma.school.findUnique({
            where: { id: role.schoolId },
            include: {
                levelProgress: { include: { level: true } },
                badges: { include: { badge: true } },
                district: true,
            },
        });
    }
    async adminList(filters) {
        return this.prisma.school.findMany({
            where: {
                deletedAt: null,
                ...(filters.districtId ? { districtId: filters.districtId } : {}),
                ...(filters.talukaId ? { talukaId: filters.talukaId } : {}),
                ...(filters.level != null ? { currentLevel: filters.level } : {}),
                ...(filters.q
                    ? { OR: [{ name: { contains: filters.q, mode: 'insensitive' } }, { udiseCode: { contains: filters.q } }] }
                    : {}),
            },
            include: { district: true, taluka: true },
            orderBy: { createdAt: 'desc' },
        });
    }
};
exports.SchoolsService = SchoolsService;
exports.SchoolsService = SchoolsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SchoolsService);
//# sourceMappingURL=schools.service.js.map