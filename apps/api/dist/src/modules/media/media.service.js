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
var MediaService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MediaService = void 0;
const common_1 = require("@nestjs/common");
const shared_1 = require("@wareguruji/shared");
const prisma_service_1 = require("../../infra/database/prisma.service");
const storage_service_1 = require("../../infra/storage/storage.service");
let MediaService = MediaService_1 = class MediaService {
    prisma;
    storage;
    logger = new common_1.Logger(MediaService_1.name);
    constructor(prisma, storage) {
        this.prisma = prisma;
        this.storage = storage;
    }
    async presign(input) {
        if (!shared_1.IMAGE_MIME_WHITELIST.includes(input.contentType) &&
            input.contentType !== 'application/pdf' &&
            input.contentType !== 'video/mp4') {
            throw new common_1.BadRequestException('MIME type not allowed');
        }
        if (input.size > shared_1.MAX_IMAGE_UPLOAD_BYTES * 3) {
            throw new common_1.BadRequestException('File too large');
        }
        const ext = input.contentType.split('/')[1]?.replace('jpeg', 'jpg');
        return this.storage.presignUpload({
            contentType: input.contentType,
            folder: 'schools',
            ext,
        });
    }
    async confirm(input) {
        if (input.type === 'IMAGE' && !input.consentConfirmed) {
            throw new common_1.BadRequestException('consentConfirmed required for images');
        }
        const asset = await this.prisma.mediaAsset.create({
            data: {
                type: input.type,
                url: input.url,
                storageKey: input.key,
                schoolId: input.schoolId,
                consentConfirmed: input.consentConfirmed,
                moderationStatus: input.moderationStatus || 'PENDING',
                title: input.title,
                theme: input.theme,
            },
        });
        this.logger.log(`Media confirmed ${asset.id}`);
        return asset;
    }
    async gallery(filters) {
        return this.prisma.mediaAsset.findMany({
            where: {
                type: 'IMAGE',
                moderationStatus: 'APPROVED',
                consentConfirmed: true,
                ...(filters.schoolId ? { schoolId: filters.schoolId } : {}),
                ...(filters.districtId ? { districtId: filters.districtId } : {}),
                ...(filters.theme ? { theme: filters.theme } : {}),
            },
            orderBy: { createdAt: 'desc' },
            take: 60,
        });
    }
    async videos(teacherOnly = false, lang = 'mr') {
        const rows = await this.prisma.videoLink.findMany({
            where: teacherOnly ? {} : { teacherOnly: false },
            orderBy: { createdAt: 'desc' },
        });
        return rows.map((v) => ({
            id: v.id,
            youtubeId: v.youtubeId,
            title: (0, shared_1.pickLocalized)(v.title, lang),
            titleJson: v.title,
            playlist: v.playlist,
            teacherOnly: v.teacherOnly,
        }));
    }
    async upsertVideo(data) {
        if (data.id) {
            return this.prisma.videoLink.update({
                where: { id: data.id },
                data: {
                    youtubeId: data.youtubeId,
                    title: data.title,
                    playlist: data.playlist,
                    teacherOnly: data.teacherOnly ?? false,
                },
            });
        }
        return this.prisma.videoLink.create({
            data: {
                youtubeId: data.youtubeId,
                title: data.title,
                playlist: data.playlist || 'public',
                teacherOnly: data.teacherOnly ?? false,
            },
        });
    }
    async deleteVideo(id) {
        return this.prisma.videoLink.delete({ where: { id } });
    }
    async moderate(id, status) {
        return this.prisma.mediaAsset.update({
            where: { id },
            data: { moderationStatus: status },
        });
    }
    async adminGallery() {
        return this.prisma.mediaAsset.findMany({
            where: { type: 'IMAGE' },
            orderBy: { createdAt: 'desc' },
            take: 100,
        });
    }
    async addToPublicGallery(mediaAssetId) {
        const gal = await this.prisma.gallery.upsert({
            where: { key: 'public-home' },
            create: { key: 'public-home', title: { mr: 'गॅलरी', en: 'Gallery' } },
            update: {},
        });
        return this.prisma.galleryItem.create({
            data: { galleryId: gal.id, mediaAssetId, sortOrder: Date.now() % 1000 },
        });
    }
    async createFromUrl(input) {
        if (!input.url?.startsWith('/') && !input.url?.startsWith('http')) {
            throw new common_1.BadRequestException('url must be absolute http(s) or site path');
        }
        const asset = await this.prisma.mediaAsset.create({
            data: {
                type: 'IMAGE',
                url: input.url,
                storageKey: `cms/${Date.now()}`,
                consentConfirmed: true,
                moderationStatus: 'APPROVED',
                title: (input.title || { mr: 'Gallery', en: 'Gallery', hi: 'Gallery' }),
                theme: input.theme || 'campus',
            },
        });
        await this.addToPublicGallery(asset.id);
        return asset;
    }
};
exports.MediaService = MediaService;
exports.MediaService = MediaService = MediaService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        storage_service_1.StorageService])
], MediaService);
//# sourceMappingURL=media.service.js.map