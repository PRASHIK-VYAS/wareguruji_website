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
var CsrService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CsrService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../infra/database/prisma.service");
const STAGE_ORDER = [
    'PROPOSAL', 'APPROVED', 'FUNDS_RELEASED', 'WORK_STARTED', 'MIDWAY_PHOTOS', 'COMPLETED', 'REPORT_SENT',
];
let CsrService = CsrService_1 = class CsrService {
    prisma;
    logger = new common_1.Logger(CsrService_1.name);
    constructor(prisma) {
        this.prisma = prisma;
    }
    async schoolId(userId) {
        const role = await this.prisma.userRole.findFirst({ where: { userId, schoolId: { not: null } } });
        if (!role?.schoolId)
            throw new common_1.ForbiddenException();
        return role.schoolId;
    }
    async companyId(userId) {
        const role = await this.prisma.userRole.findFirst({ where: { userId, companyId: { not: null } } });
        if (!role?.companyId)
            throw new common_1.ForbiddenException();
        return role.companyId;
    }
    async createNeed(userId, data) {
        const schoolId = await this.schoolId(userId);
        return this.prisma.schoolNeed.create({ data: { schoolId, ...data, description: data.description, photos: data.photos } });
    }
    async myNeeds(userId) {
        const schoolId = await this.schoolId(userId);
        return this.prisma.schoolNeed.findMany({ where: { schoolId }, orderBy: { createdAt: 'desc' } });
    }
    async companySchools(filters) {
        return this.prisma.school.findMany({
            where: {
                deletedAt: null,
                publicProfileVisible: true,
                ...(filters.districtId ? { districtId: filters.districtId } : {}),
                ...(filters.level != null ? { currentLevel: filters.level } : {}),
                needs: {
                    some: {
                        status: 'OPEN',
                        ...(filters.need ? { category: filters.need } : {}),
                        ...(filters.budgetMax != null ? { estimateInr: { lte: filters.budgetMax } } : {}),
                    },
                },
            },
            include: { needs: { where: { status: 'OPEN' } }, district: true },
        });
    }
    async showInterest(userId, body) {
        const companyId = await this.companyId(userId);
        const interest = await this.prisma.csrInterest.create({ data: { companyId, ...body } });
        await this.prisma.notification.create({
            data: {
                template: 'CSR_INTEREST',
                channel: 'EMAIL',
                audience: { type: 'admin' },
                body: { en: `CSR interest on school ${body.schoolId}` },
                status: 'QUEUED',
            },
        });
        return interest;
    }
    async companyProjects(userId) {
        const companyId = await this.companyId(userId);
        return this.prisma.csrProject.findMany({
            where: { companyId },
            include: { school: true, stages: { orderBy: { createdAt: 'asc' } } },
        });
    }
    async schoolProjects(userId) {
        const schoolId = await this.schoolId(userId);
        return this.prisma.csrProject.findMany({
            where: { schoolId },
            include: { company: true, stages: true },
        });
    }
    async match(adminId, body) {
        const project = await this.prisma.csrProject.create({
            data: {
                schoolId: body.schoolId,
                companyId: body.companyId,
                title: body.title,
                budgetInr: body.budgetInr,
                currentStage: 'PROPOSAL',
                stages: { create: { stage: 'PROPOSAL', dueDate: new Date(Date.now() + 7 * 86400000) } },
            },
            include: { stages: true },
        });
        await this.prisma.schoolNeed.updateMany({
            where: { schoolId: body.schoolId, status: 'OPEN' },
            data: { status: 'MATCHED' },
        });
        this.logger.log(`CSR reminder scheduled for project ${project.id}`);
        await this.prisma.auditLog.create({
            data: { actorId: adminId, action: 'CSR_MATCH', entityType: 'CsrProject', entityId: project.id, after: body },
        });
        return project;
    }
    async updateStage(projectId, stage, notes) {
        if (!STAGE_ORDER.includes(stage))
            throw new common_1.NotFoundException();
        const project = await this.prisma.csrProject.update({
            where: { id: projectId },
            data: { currentStage: stage },
        });
        await this.prisma.projectStageEvent.create({
            data: { projectId, stage, notes, completedAt: new Date() },
        });
        return project;
    }
    async project(id) {
        const p = await this.prisma.csrProject.findUnique({
            where: { id },
            include: { school: true, company: true, stages: true },
        });
        if (!p)
            throw new common_1.NotFoundException();
        return p;
    }
};
exports.CsrService = CsrService;
exports.CsrService = CsrService = CsrService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CsrService);
//# sourceMappingURL=csr.service.js.map