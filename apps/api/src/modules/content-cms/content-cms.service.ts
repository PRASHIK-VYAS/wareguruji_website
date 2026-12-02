import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../infra/database/prisma.service';
import { pickLocalized } from '@wareguruji/shared';

@Injectable()
export class ContentCmsService {
  constructor(private readonly prisma: PrismaService) {}

  async page(pageKey: string) {
    const page = await this.prisma.page.findUnique({
      where: { key: pageKey },
      include: { sections: { orderBy: { sortOrder: 'asc' } } },
    });
    if (!page) throw new NotFoundException();
    return page;
  }

  async listPages() {
    return this.prisma.page.findMany({
      include: { sections: { orderBy: { sortOrder: 'asc' } } },
      orderBy: { key: 'asc' },
    });
  }

  async upsertSection(pageKey: string, key: string, blocks: object, sortOrder = 0) {
    const page = await this.prisma.page.upsert({
      where: { key: pageKey },
      create: { key: pageKey, title: { mr: pageKey, en: pageKey } },
      update: {},
    });
    return this.prisma.section.upsert({
      where: { pageId_key: { pageId: page.id, key } },
      create: { pageId: page.id, key, blocks: blocks as object, sortOrder },
      update: { blocks: blocks as object, sortOrder },
    });
  }

  async milestones(lang = 'mr') {
    const rows = await this.prisma.milestone.findMany({ orderBy: { sortOrder: 'asc' } });
    return rows.map((m) => ({
      id: m.id,
      yearLabel: m.yearLabel,
      title: pickLocalized(m.title as any, lang as any),
      body: pickLocalized(m.body as any, lang as any),
      imageUrl: m.imageUrl,
      sortOrder: m.sortOrder,
      titleJson: m.title,
      bodyJson: m.body,
    }));
  }

  async upsertMilestone(data: {
    id?: string;
    yearLabel: string;
    title: object;
    body: object;
    imageUrl?: string;
    sortOrder?: number;
  }) {
    if (data.id) {
      return this.prisma.milestone.update({
        where: { id: data.id },
        data: {
          yearLabel: data.yearLabel,
          title: data.title as object,
          body: data.body as object,
          imageUrl: data.imageUrl,
          sortOrder: data.sortOrder ?? 0,
        },
      });
    }
    return this.prisma.milestone.create({
      data: {
        yearLabel: data.yearLabel,
        title: data.title as object,
        body: data.body as object,
        imageUrl: data.imageUrl,
        sortOrder: data.sortOrder ?? 0,
      },
    });
  }

  async deleteMilestone(id: string) {
    return this.prisma.milestone.delete({ where: { id } });
  }

  async innovations(lang = 'mr') {
    const rows = await this.prisma.innovation.findMany({ orderBy: { sortOrder: 'asc' } });
    return rows.map((m) => ({
      id: m.id,
      slug: m.slug,
      title: pickLocalized(m.title as any, lang as any),
      body: pickLocalized(m.body as any, lang as any),
      coverUrl: m.coverUrl,
      sortOrder: m.sortOrder,
      titleJson: m.title,
      bodyJson: m.body,
    }));
  }

  async upsertInnovation(data: {
    id?: string;
    slug: string;
    title: object;
    body: object;
    coverUrl?: string;
    sortOrder?: number;
  }) {
    if (data.id) {
      return this.prisma.innovation.update({
        where: { id: data.id },
        data: {
          slug: data.slug,
          title: data.title as object,
          body: data.body as object,
          coverUrl: data.coverUrl,
          sortOrder: data.sortOrder ?? 0,
        },
      });
    }
    return this.prisma.innovation.upsert({
      where: { slug: data.slug },
      create: {
        slug: data.slug,
        title: data.title as object,
        body: data.body as object,
        coverUrl: data.coverUrl,
        sortOrder: data.sortOrder ?? 0,
      },
      update: {
        title: data.title as object,
        body: data.body as object,
        coverUrl: data.coverUrl,
        sortOrder: data.sortOrder ?? 0,
      },
    });
  }

  async deleteInnovation(id: string) {
    return this.prisma.innovation.delete({ where: { id } });
  }

  async updatePillar(
    key: string,
    data: { name?: object; description?: object; progressPercent?: number },
  ) {
    const pillar = await this.prisma.pillar.findUnique({ where: { key } });
    if (!pillar) throw new NotFoundException();
    const description = data.description
      ? data.description
      : {
          ...(pillar.description as object),
          ...(data.progressPercent != null
            ? { progressPercent: data.progressPercent }
            : {}),
        };
    return this.prisma.pillar.update({
      where: { key },
      data: {
        ...(data.name ? { name: data.name as object } : {}),
        description: description as object,
      },
    });
  }

  async pillars(lang = 'mr') {
    const rows = await this.prisma.pillar.findMany({ orderBy: { sortOrder: 'asc' } });
    return rows.map((p) => {
      const desc = p.description as any;
      return {
        id: p.id,
        key: p.key,
        name: pickLocalized(p.name as any, lang as any),
        description: pickLocalized(desc, lang as any),
        progressPercent: Number(desc?.progressPercent ?? 0),
        nameJson: p.name,
        descriptionJson: p.description,
      };
    });
  }
}
