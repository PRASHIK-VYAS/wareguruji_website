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
exports.NewsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../infra/database/prisma.service");
const shared_1 = require("@wareguruji/shared");
const slug_1 = require("../../common/utils/slug");
let NewsService = class NewsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async list(lang = 'mr') {
        const rows = await this.prisma.newsPost.findMany({
            where: { deletedAt: null, publishedAt: { not: null } },
            orderBy: { publishedAt: 'desc' },
            take: 50,
        });
        return rows.map((n) => ({
            id: n.id,
            slug: n.slug,
            title: (0, shared_1.pickLocalized)(n.title, lang),
            excerpt: (0, shared_1.pickLocalized)(n.excerpt, lang),
            coverUrl: n.coverUrl,
            publishedAt: n.publishedAt,
            isDemo: n.isDemo,
        }));
    }
    async bySlug(slug, lang = 'mr') {
        const n = await this.prisma.newsPost.findUnique({ where: { slug } });
        if (!n || n.deletedAt)
            throw new common_1.NotFoundException();
        return {
            id: n.id,
            slug: n.slug,
            title: (0, shared_1.pickLocalized)(n.title, lang),
            excerpt: (0, shared_1.pickLocalized)(n.excerpt, lang),
            body: (0, shared_1.pickLocalized)(n.body, lang),
            coverUrl: n.coverUrl,
            publishedAt: n.publishedAt,
            titleJson: n.title,
            excerptJson: n.excerpt,
            bodyJson: n.body,
        };
    }
    async adminList() {
        return this.prisma.newsPost.findMany({
            where: { deletedAt: null },
            orderBy: { updatedAt: 'desc' },
        });
    }
    async upsert(data) {
        const slug = data.slug ||
            (0, slug_1.slugify)((0, shared_1.pickLocalized)(data.title, 'en') || (0, shared_1.pickLocalized)(data.title, 'mr')) ||
            `news-${Date.now()}`;
        if (data.id) {
            return this.prisma.newsPost.update({
                where: { id: data.id },
                data: {
                    slug,
                    title: data.title,
                    excerpt: data.excerpt,
                    body: data.body,
                    coverUrl: data.coverUrl,
                    publishedAt: data.published === false ? null : new Date(),
                },
            });
        }
        return this.prisma.newsPost.create({
            data: {
                slug,
                title: data.title,
                excerpt: data.excerpt,
                body: data.body,
                coverUrl: data.coverUrl,
                publishedAt: data.published === false ? null : new Date(),
            },
        });
    }
    async softDelete(id) {
        return this.prisma.newsPost.update({
            where: { id },
            data: { deletedAt: new Date() },
        });
    }
};
exports.NewsService = NewsService;
exports.NewsService = NewsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], NewsService);
//# sourceMappingURL=news.service.js.map