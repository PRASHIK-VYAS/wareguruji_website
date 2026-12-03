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
exports.PartnersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../infra/database/prisma.service");
const shared_1 = require("@wareguruji/shared");
const slug_1 = require("../../common/utils/slug");
let PartnersService = class PartnersService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async list(lang = 'mr') {
        const rows = await this.prisma.company.findMany({ where: { deletedAt: null } });
        return rows.map((c) => ({
            id: c.id,
            slug: c.slug,
            name: c.name,
            logoUrl: c.logoUrl,
            description: (0, shared_1.pickLocalized)(c.description || { mr: c.name }, lang),
            isDemo: c.isDemo,
        }));
    }
    async bySlug(slug, lang = 'mr') {
        const c = await this.prisma.company.findUnique({
            where: { slug },
            include: { projects: { include: { school: true, stages: true } } },
        });
        if (!c || c.deletedAt)
            throw new common_1.NotFoundException();
        return {
            id: c.id,
            slug: c.slug,
            name: c.name,
            logoUrl: c.logoUrl,
            description: (0, shared_1.pickLocalized)(c.description || { mr: c.name }, lang),
            projects: c.projects.map((p) => ({
                id: p.id,
                title: p.title,
                schoolName: p.school.name,
                currentStage: p.currentStage,
                budgetInr: p.budgetInr,
            })),
        };
    }
    async upsert(data) {
        const slug = data.slug || (0, slug_1.slugify)(data.name) || `partner-${Date.now()}`;
        if (data.id) {
            return this.prisma.company.update({
                where: { id: data.id },
                data: {
                    name: data.name,
                    slug,
                    logoUrl: data.logoUrl,
                    description: data.description,
                },
            });
        }
        return this.prisma.company.upsert({
            where: { slug },
            create: {
                name: data.name,
                slug,
                logoUrl: data.logoUrl,
                description: (data.description || { mr: data.name, en: data.name }),
            },
            update: {
                name: data.name,
                logoUrl: data.logoUrl,
                description: data.description,
            },
        });
    }
    async softDelete(id) {
        return this.prisma.company.update({
            where: { id },
            data: { deletedAt: new Date() },
        });
    }
};
exports.PartnersService = PartnersService;
exports.PartnersService = PartnersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PartnersService);
//# sourceMappingURL=partners.service.js.map