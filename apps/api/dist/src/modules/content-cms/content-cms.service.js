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
exports.ContentCmsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../infra/database/prisma.service");
const shared_1 = require("@wareguruji/shared");
let ContentCmsService = class ContentCmsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async page(pageKey) {
        const page = await this.prisma.page.findUnique({
            where: { key: pageKey },
            include: { sections: { orderBy: { sortOrder: 'asc' } } },
        });
        if (!page)
            throw new common_1.NotFoundException();
        return page;
    }
    async listPages() {
        return this.prisma.page.findMany({
            include: { sections: { orderBy: { sortOrder: 'asc' } } },
            orderBy: { key: 'asc' },
        });
    }
    async upsertSection(pageKey, key, blocks, sortOrder = 0) {
        const page = await this.prisma.page.upsert({
            where: { key: pageKey },
            create: { key: pageKey, title: { mr: pageKey, en: pageKey } },
            update: {},
        });
        return this.prisma.section.upsert({
            where: { pageId_key: { pageId: page.id, key } },
            create: { pageId: page.id, key, blocks: blocks, sortOrder },
            update: { blocks: blocks, sortOrder },
        });
    }
    async milestones(lang = 'mr') {
        const rows = await this.prisma.milestone.findMany({ orderBy: { sortOrder: 'asc' } });
        return rows.map((m) => ({
            id: m.id,
            yearLabel: m.yearLabel,
            title: (0, shared_1.pickLocalized)(m.title, lang),
            body: (0, shared_1.pickLocalized)(m.body, lang),
            imageUrl: m.imageUrl,
            sortOrder: m.sortOrder,
            titleJson: m.title,
            bodyJson: m.body,
        }));
    }
    async upsertMilestone(data) {
        if (data.id) {
            return this.prisma.milestone.update({
                where: { id: data.id },
                data: {
                    yearLabel: data.yearLabel,
                    title: data.title,
                    body: data.body,
                    imageUrl: data.imageUrl,
                    sortOrder: data.sortOrder ?? 0,
                },
            });
        }
        return this.prisma.milestone.create({
            data: {
                yearLabel: data.yearLabel,
                title: data.title,
                body: data.body,
                imageUrl: data.imageUrl,
                sortOrder: data.sortOrder ?? 0,
            },
        });
    }
    async deleteMilestone(id) {
        return this.prisma.milestone.delete({ where: { id } });
    }
    async innovations(lang = 'mr') {
        const rows = await this.prisma.innovation.findMany({ orderBy: { sortOrder: 'asc' } });
        return rows.map((m) => ({
            id: m.id,
            slug: m.slug,
            title: (0, shared_1.pickLocalized)(m.title, lang),
            body: (0, shared_1.pickLocalized)(m.body, lang),
            coverUrl: m.coverUrl,
            sortOrder: m.sortOrder,
            titleJson: m.title,
            bodyJson: m.body,
        }));
    }
    async upsertInnovation(data) {
        if (data.id) {
            return this.prisma.innovation.update({
                where: { id: data.id },
                data: {
                    slug: data.slug,
                    title: data.title,
                    body: data.body,
                    coverUrl: data.coverUrl,
                    sortOrder: data.sortOrder ?? 0,
                },
            });
        }
        return this.prisma.innovation.upsert({
            where: { slug: data.slug },
            create: {
                slug: data.slug,
                title: data.title,
                body: data.body,
                coverUrl: data.coverUrl,
                sortOrder: data.sortOrder ?? 0,
            },
            update: {
                title: data.title,
                body: data.body,
                coverUrl: data.coverUrl,
                sortOrder: data.sortOrder ?? 0,
            },
        });
    }
    async deleteInnovation(id) {
        return this.prisma.innovation.delete({ where: { id } });
    }
    async updatePillar(key, data) {
        const pillar = await this.prisma.pillar.findUnique({ where: { key } });
        if (!pillar)
            throw new common_1.NotFoundException();
        const description = data.description
            ? data.description
            : {
                ...pillar.description,
                ...(data.progressPercent != null
                    ? { progressPercent: data.progressPercent }
                    : {}),
            };
        return this.prisma.pillar.update({
            where: { key },
            data: {
                ...(data.name ? { name: data.name } : {}),
                description: description,
            },
        });
    }
    async pillars(lang = 'mr') {
        const rows = await this.prisma.pillar.findMany({ orderBy: { sortOrder: 'asc' } });
        return rows.map((p) => {
            const desc = p.description;
            return {
                id: p.id,
                key: p.key,
                name: (0, shared_1.pickLocalized)(p.name, lang),
                description: (0, shared_1.pickLocalized)(desc, lang),
                progressPercent: Number(desc?.progressPercent ?? 0),
                nameJson: p.name,
                descriptionJson: p.description,
            };
        });
    }
};
exports.ContentCmsService = ContentCmsService;
exports.ContentCmsService = ContentCmsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ContentCmsService);
//# sourceMappingURL=content-cms.service.js.map