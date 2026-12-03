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
exports.StatsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../infra/database/prisma.service");
let StatsService = class StatsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async publicStats() {
        const [schoolsJoined, districts, studentsReached, teachers] = await Promise.all([
            this.prisma.school.count({ where: { status: { in: ['ACTIVE', 'PENDING'] }, deletedAt: null } }),
            this.prisma.school.findMany({
                where: { deletedAt: null },
                distinct: ['districtId'],
                select: { districtId: true },
            }),
            this.prisma.school.aggregate({
                _sum: { studentCount: true },
                where: { deletedAt: null },
            }),
            this.prisma.school.aggregate({
                _sum: { teacherCount: true },
                where: { deletedAt: null },
            }),
        ]);
        return {
            schoolsJoined,
            districts: districts.length,
            studentsReached: studentsReached._sum.studentCount || 0,
            teachersReached: teachers._sum.teacherCount || 0,
            demoNote: 'Counters include demo seed data until launch wipe',
        };
    }
    async adminStats() {
        const [schoolsJoined, districts, waitingReview] = await Promise.all([
            this.prisma.school.count({ where: { deletedAt: null } }),
            this.prisma.school.findMany({ distinct: ['districtId'], select: { districtId: true } }),
            this.prisma.schoolLevelProgress.count({ where: { status: 'SUBMITTED' } }),
        ]);
        return { schoolsJoined, districts: districts.length, waitingReview };
    }
};
exports.StatsService = StatsService;
exports.StatsService = StatsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], StatsService);
//# sourceMappingURL=stats.service.js.map