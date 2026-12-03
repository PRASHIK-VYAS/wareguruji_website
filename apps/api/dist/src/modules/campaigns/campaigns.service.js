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
exports.CampaignsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../infra/database/prisma.service");
const shared_1 = require("@wareguruji/shared");
let CampaignsService = class CampaignsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async list(lang = 'mr') {
        const rows = await this.prisma.campaign.findMany({ orderBy: { createdAt: 'desc' } });
        return rows.map((c) => ({
            slug: c.slug,
            title: (0, shared_1.pickLocalized)(c.title, lang),
            goal: (0, shared_1.pickLocalized)(c.goal, lang),
            progress: c.progress,
            target: c.target,
            coverUrl: c.coverUrl,
            isSample: c.isSample,
        }));
    }
    async bySlug(slug, lang = 'mr') {
        const c = await this.prisma.campaign.findUnique({ where: { slug } });
        if (!c)
            throw new common_1.NotFoundException();
        return {
            ...c,
            title: (0, shared_1.pickLocalized)(c.title, lang),
            goal: (0, shared_1.pickLocalized)(c.goal, lang),
        };
    }
};
exports.CampaignsService = CampaignsService;
exports.CampaignsService = CampaignsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CampaignsService);
//# sourceMappingURL=campaigns.service.js.map