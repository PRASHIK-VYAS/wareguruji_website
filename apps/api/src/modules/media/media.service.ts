import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { IMAGE_MIME_WHITELIST, MAX_IMAGE_UPLOAD_BYTES, pickLocalized } from '@wareguruji/shared';
import { PrismaService } from '../../infra/database/prisma.service';
import { StorageService } from '../../infra/storage/storage.service';

@Injectable()
export class MediaService {
  private readonly logger = new Logger(MediaService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly storage: StorageService,
  ) {}

  async presign(input: {
    contentType: string;
    size: number;
    consentConfirmed?: boolean;
    schoolId?: string;
  }) {
    if (
      !(IMAGE_MIME_WHITELIST as readonly string[]).includes(input.contentType) &&
      input.contentType !== 'application/pdf' &&
      input.contentType !== 'video/mp4'
    ) {
      throw new BadRequestException('MIME type not allowed');
    }
    if (input.size > MAX_IMAGE_UPLOAD_BYTES * 3) {
      throw new BadRequestException('File too large');
    }
    const ext = input.contentType.split('/')[1]?.replace('jpeg', 'jpg');
    return this.storage.presignUpload({
      contentType: input.contentType,
      folder: 'schools',
      ext,
    });
  }

  async confirm(input: {
    key: string;
    url: string;
    type: 'IMAGE' | 'VIDEO' | 'DOCUMENT';
    schoolId?: string;
    consentConfirmed: boolean;
    title?: object;
    theme?: string;
    moderationStatus?: 'PENDING' | 'APPROVED' | 'REJECTED';
  }) {
    if (input.type === 'IMAGE' && !input.consentConfirmed) {
      throw new BadRequestException('consentConfirmed required for images');
    }
    const asset = await this.prisma.mediaAsset.create({
      data: {
        type: input.type,
        url: input.url,
        storageKey: input.key,
        schoolId: input.schoolId,
        consentConfirmed: input.consentConfirmed,
        moderationStatus: input.moderationStatus || 'PENDING',
        title: input.title as object,
        theme: input.theme,
      },
    });
    this.logger.log(`Media confirmed ${asset.id}`);
    return asset;
  }

  async gallery(filters: { schoolId?: string; districtId?: string; theme?: string }) {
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
      title: pickLocalized(v.title as any, lang as any),
      titleJson: v.title,
      playlist: v.playlist,
      teacherOnly: v.teacherOnly,
    }));
  }

  async upsertVideo(data: {
    id?: string;
    youtubeId: string;
    title: object;
    playlist?: string;
    teacherOnly?: boolean;
  }) {
    if (data.id) {
      return this.prisma.videoLink.update({
        where: { id: data.id },
        data: {
          youtubeId: data.youtubeId,
          title: data.title as object,
          playlist: data.playlist,
          teacherOnly: data.teacherOnly ?? false,
        },
      });
    }
    return this.prisma.videoLink.create({
      data: {
        youtubeId: data.youtubeId,
        title: data.title as object,
        playlist: data.playlist || 'public',
        teacherOnly: data.teacherOnly ?? false,
      },
    });
  }

  async deleteVideo(id: string) {
    return this.prisma.videoLink.delete({ where: { id } });
  }

  async moderate(id: string, status: 'APPROVED' | 'REJECTED') {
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

  async addToPublicGallery(mediaAssetId: string) {
    const gal = await this.prisma.gallery.upsert({
      where: { key: 'public-home' },
      create: { key: 'public-home', title: { mr: 'गॅलरी', en: 'Gallery' } },
      update: {},
    });
    return this.prisma.galleryItem.create({
      data: { galleryId: gal.id, mediaAssetId, sortOrder: Date.now() % 1000 },
    });
  }

  async createFromUrl(input: { url: string; title?: object; theme?: string }) {
    if (!input.url?.startsWith('/') && !input.url?.startsWith('http')) {
      throw new BadRequestException('url must be absolute http(s) or site path');
    }
    const asset = await this.prisma.mediaAsset.create({
      data: {
        type: 'IMAGE',
        url: input.url,
        storageKey: `cms/${Date.now()}`,
        consentConfirmed: true,
        moderationStatus: 'APPROVED',
        title: (input.title || { mr: 'Gallery', en: 'Gallery', hi: 'Gallery' }) as object,
        theme: input.theme || 'campus',
      },
    });
    await this.addToPublicGallery(asset.id);
    return asset;
  }
}
