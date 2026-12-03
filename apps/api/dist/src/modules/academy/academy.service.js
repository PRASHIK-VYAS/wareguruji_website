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
exports.AcademyService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../infra/database/prisma.service");
const shared_1 = require("@wareguruji/shared");
let AcademyService = class AcademyService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async courses(lang = 'mr') {
        const rows = await this.prisma.course.findMany({ include: { modules: { include: { lessons: true, quizzes: true } } } });
        return rows.map((c) => ({
            slug: c.slug,
            trackKey: c.trackKey,
            title: (0, shared_1.pickLocalized)(c.title, lang),
            description: (0, shared_1.pickLocalized)(c.description, lang),
            isSample: c.isSample,
            modules: c.modules.map((m) => ({
                id: m.id,
                title: (0, shared_1.pickLocalized)(m.title, lang),
                lessonCount: m.lessons.length,
                quizCount: m.quizzes.length,
            })),
        }));
    }
    async course(slug, lang = 'mr') {
        const c = await this.prisma.course.findUnique({
            where: { slug },
            include: { modules: { include: { lessons: true, quizzes: { include: { questions: true } } }, orderBy: { sortOrder: 'asc' } }, sessions: true },
        });
        if (!c)
            throw new common_1.NotFoundException();
        return {
            slug: c.slug,
            title: (0, shared_1.pickLocalized)(c.title, lang),
            description: (0, shared_1.pickLocalized)(c.description, lang),
            modules: c.modules,
            sessions: c.sessions,
            isSample: c.isSample,
        };
    }
    async sessions(lang = 'mr') {
        const rows = await this.prisma.trainingSession.findMany({ include: { course: true }, orderBy: { startsAt: 'asc' } });
        return rows.map((s) => ({
            id: s.id,
            title: (0, shared_1.pickLocalized)(s.title, lang),
            course: (0, shared_1.pickLocalized)(s.course.title, lang),
            startsAt: s.startsAt,
            seats: s.seats,
            seatsTaken: s.seatsTaken,
            location: s.location,
        }));
    }
    async registerSession(sessionId, body) {
        const reg = await this.prisma.sessionRegistration.create({ data: { sessionId, ...body } });
        await this.prisma.trainingSession.update({
            where: { id: sessionId },
            data: { seatsTaken: { increment: 1 } },
        });
        return reg;
    }
};
exports.AcademyService = AcademyService;
exports.AcademyService = AcademyService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AcademyService);
//# sourceMappingURL=academy.service.js.map