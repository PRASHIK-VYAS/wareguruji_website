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
exports.LevelsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../infra/database/prisma.service");
const shared_1 = require("@wareguruji/shared");
let LevelsService = class LevelsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async schoolIdForUser(userId) {
        const role = await this.prisma.userRole.findFirst({
            where: { userId, schoolId: { not: null } },
        });
        if (!role?.schoolId)
            throw new common_1.ForbiddenException('No school scope');
        return role.schoolId;
    }
    async journey(userId, lang = 'mr') {
        const schoolId = await this.schoolIdForUser(userId);
        const school = await this.prisma.school.findUnique({ where: { id: schoolId } });
        const progress = await this.prisma.schoolLevelProgress.findMany({
            where: { schoolId },
            include: { level: true },
            orderBy: { level: { number: 'asc' } },
        });
        const pillars = await this.prisma.pillar.findMany({ orderBy: { sortOrder: 'asc' } });
        return {
            school,
            levels: progress.map((p) => ({
                number: p.level.number,
                name: (0, shared_1.pickLocalized)(p.level.name, lang),
                status: p.status,
                progressId: p.id,
            })),
            pillars: pillars.map((p) => ({
                key: p.key,
                name: (0, shared_1.pickLocalized)(p.name, lang),
            })),
        };
    }
    async levelDetail(userId, levelNumber, lang = 'mr') {
        const schoolId = await this.schoolIdForUser(userId);
        const level = await this.prisma.level.findUnique({
            where: { number: levelNumber },
            include: {
                tasks: { include: { pillar: true, questions: true }, orderBy: [{ weekNo: 'asc' }, { sortOrder: 'asc' }] },
            },
        });
        if (!level)
            throw new common_1.NotFoundException();
        const progress = await this.prisma.schoolLevelProgress.findUnique({
            where: { schoolId_levelId: { schoolId, levelId: level.id } },
        });
        const completions = await this.prisma.taskCompletion.findMany({
            where: { schoolId, taskId: { in: level.tasks.map((t) => t.id) } },
        });
        const done = new Set(completions.map((c) => c.taskId));
        return {
            level: {
                number: level.number,
                name: (0, shared_1.pickLocalized)(level.name, lang),
                status: progress?.status,
            },
            tasksDone: done.size,
            tasksTotal: level.tasks.length,
            weeks: this.groupByWeek(level.tasks, done, lang),
        };
    }
    groupByWeek(tasks, done, lang) {
        const map = new Map();
        for (const t of tasks) {
            const list = map.get(t.weekNo) || [];
            list.push({
                id: t.id,
                type: t.type,
                title: (0, shared_1.pickLocalized)(t.title, lang),
                body: (0, shared_1.pickLocalized)(t.body, lang),
                pillar: (0, shared_1.pickLocalized)(t.pillar.name, lang),
                pillarKey: t.pillar.key,
                isSample: t.isSample,
                completed: done.has(t.id),
                questions: t.questions.map((q) => (0, shared_1.pickLocalized)(q.prompt, lang)),
            });
            map.set(t.weekNo, list);
        }
        return [...map.entries()].map(([weekNo, tasks]) => ({ weekNo, tasks }));
    }
    async completeTask(userId, taskId, payload) {
        const schoolId = await this.schoolIdForUser(userId);
        return this.prisma.taskCompletion.upsert({
            where: { schoolId_taskId: { schoolId, taskId } },
            create: { schoolId, taskId, payload: payload },
            update: { payload: payload, completedAt: new Date() },
        });
    }
    async submitLevel(userId, levelNumber, answers, uploadKeys) {
        const schoolId = await this.schoolIdForUser(userId);
        const level = await this.prisma.level.findUnique({ where: { number: levelNumber } });
        if (!level)
            throw new common_1.NotFoundException();
        const progress = await this.prisma.schoolLevelProgress.findUnique({
            where: { schoolId_levelId: { schoolId, levelId: level.id } },
        });
        if (!progress || !['IN_PROGRESS', 'SENT_BACK'].includes(progress.status)) {
            throw new common_1.BadRequestException('Level not open for submission');
        }
        const submission = await this.prisma.submission.create({
            data: {
                schoolId,
                progressId: progress.id,
                answers: answers,
                uploadKeys: uploadKeys,
            },
        });
        await this.prisma.schoolLevelProgress.update({
            where: { id: progress.id },
            data: { status: 'SUBMITTED', submittedAt: new Date() },
        });
        return submission;
    }
    async reviewQueue() {
        return this.prisma.schoolLevelProgress.findMany({
            where: { status: 'SUBMITTED' },
            include: {
                school: { include: { district: true } },
                level: true,
                submissions: { orderBy: { createdAt: 'desc' }, take: 1 },
            },
            orderBy: { submittedAt: 'asc' },
        });
    }
    async decide(reviewerId, progressId, decision, comment) {
        const progress = await this.prisma.schoolLevelProgress.findUnique({
            where: { id: progressId },
            include: { level: true, school: true, submissions: { orderBy: { createdAt: 'desc' }, take: 1 } },
        });
        if (!progress)
            throw new common_1.NotFoundException();
        const submission = progress.submissions[0];
        if (!submission)
            throw new common_1.BadRequestException('No submission');
        await this.prisma.review.create({
            data: {
                submissionId: submission.id,
                progressId,
                reviewerId,
                decision,
                comment,
            },
        });
        if (decision === 'SENT_BACK') {
            return this.prisma.schoolLevelProgress.update({
                where: { id: progressId },
                data: { status: 'SENT_BACK' },
            });
        }
        await this.prisma.schoolLevelProgress.update({
            where: { id: progressId },
            data: { status: 'APPROVED', approvedAt: new Date() },
        });
        const badge = await this.prisma.badge.findFirst({
            where: { levelId: progress.levelId },
        });
        if (badge) {
            await this.prisma.schoolBadge.upsert({
                where: { schoolId_badgeId: { schoolId: progress.schoolId, badgeId: badge.id } },
                create: { schoolId: progress.schoolId, badgeId: badge.id },
                update: {},
            });
        }
        const nextLevel = await this.prisma.level.findUnique({
            where: { number: progress.level.number + 1 },
        });
        if (nextLevel) {
            await this.prisma.schoolLevelProgress.updateMany({
                where: { schoolId: progress.schoolId, levelId: nextLevel.id },
                data: { status: 'IN_PROGRESS' },
            });
            await this.prisma.school.update({
                where: { id: progress.schoolId },
                data: { currentLevel: nextLevel.number, publicProfileVisible: true, status: 'ACTIVE' },
            });
        }
        else {
            await this.prisma.certificate.create({
                data: {
                    schoolId: progress.schoolId,
                    type: 'MISSION_SCHOOL',
                    title: {
                        mr: 'मिशन शाळा प्रमाणपत्र',
                        en: 'Mission School Certificate',
                        hi: 'मिशन स्कूल प्रमाणपत्र',
                    },
                },
            });
            const missionBadge = await this.prisma.badge.findUnique({ where: { key: 'mission_school' } });
            if (missionBadge) {
                await this.prisma.schoolBadge.upsert({
                    where: {
                        schoolId_badgeId: { schoolId: progress.schoolId, badgeId: missionBadge.id },
                    },
                    create: { schoolId: progress.schoolId, badgeId: missionBadge.id },
                    update: {},
                });
            }
            await this.prisma.school.update({
                where: { id: progress.schoolId },
                data: { currentLevel: 10, status: 'ACTIVE', publicProfileVisible: true },
            });
        }
        await this.prisma.auditLog.create({
            data: {
                actorId: reviewerId,
                action: `LEVEL_${decision}`,
                entityType: 'SchoolLevelProgress',
                entityId: progressId,
                after: { decision, comment },
            },
        });
        return { ok: true };
    }
};
exports.LevelsService = LevelsService;
exports.LevelsService = LevelsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LevelsService);
//# sourceMappingURL=levels.service.js.map