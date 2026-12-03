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
exports.AssessmentsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../infra/database/prisma.service");
const shared_1 = require("@wareguruji/shared");
let AssessmentsService = class AssessmentsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async schoolId(userId) {
        const role = await this.prisma.userRole.findFirst({ where: { userId, schoolId: { not: null } } });
        if (!role?.schoolId)
            throw new common_1.ForbiddenException();
        return role.schoolId;
    }
    async questions(lang = 'mr') {
        const qs = await this.prisma.assessmentQuestion.findMany({
            include: { pillar: true },
            orderBy: [{ pillar: { sortOrder: 'asc' } }, { sortOrder: 'asc' }],
        });
        return qs.map((q) => ({
            id: q.id,
            pillarKey: q.pillar.key,
            pillarName: (0, shared_1.pickLocalized)(q.pillar.name, lang),
            prompt: (0, shared_1.pickLocalized)(q.prompt, lang),
        }));
    }
    async myAssessments(userId) {
        const schoolId = await this.schoolId(userId);
        return this.prisma.assessmentScore.findMany({ where: { schoolId } });
    }
    async submit(userId, round, answers) {
        const schoolId = await this.schoolId(userId);
        for (const a of answers) {
            await this.prisma.assessmentAnswer.upsert({
                where: { schoolId_questionId_round: { schoolId, questionId: a.questionId, round } },
                create: { schoolId, questionId: a.questionId, round, score: a.score, photoKey: a.photoKey },
                update: { score: a.score, photoKey: a.photoKey },
            });
        }
        const withPillar = await this.prisma.assessmentAnswer.findMany({
            where: { schoolId, round },
            include: { question: { include: { pillar: true } } },
        });
        const byPillar = new Map();
        for (const row of withPillar) {
            const key = row.question.pillar.key;
            const arr = byPillar.get(key) || [];
            arr.push(row.score);
            byPillar.set(key, arr);
        }
        for (const key of shared_1.PILLAR_KEYS) {
            const scores = byPillar.get(key) || [];
            if (!scores.length)
                continue;
            const average = scores.reduce((a, b) => a + b, 0) / scores.length;
            await this.prisma.assessmentScore.upsert({
                where: { schoolId_pillarKey_round: { schoolId, pillarKey: key, round } },
                create: { schoolId, pillarKey: key, round, average },
                update: { average },
            });
        }
        return this.myAssessments(userId);
    }
    async adminSummary() {
        return this.prisma.assessmentScore.groupBy({
            by: ['pillarKey', 'round'],
            _avg: { average: true },
        });
    }
};
exports.AssessmentsService = AssessmentsService;
exports.AssessmentsService = AssessmentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AssessmentsService);
//# sourceMappingURL=assessments.service.js.map