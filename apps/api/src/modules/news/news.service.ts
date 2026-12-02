import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../infra/database/prisma.service';
import { pickLocalized } from '@wareguruji/shared';
import { slugify } from '../../common/utils/slug';

@Injectable()
export class NewsService {
  constructor(private readonly prisma: PrismaService) {}
  async list(lang = 'mr') {
    const rows = await this.prisma.newsPost.findMany({
      where: { deletedAt: null, publishedAt: { not: null } },
      orderBy: { publishedAt: 'desc' },
      take: 50,
    });
    return rows.map((n) => ({
      id: n.id,
      slug: n.slug,
      title: pickLocalized(n.title as any, lang as any),
      excerpt: pickLocalized(n.excerpt as any, lang as any),
      coverUrl: n.coverUrl,
      publishedAt: n.publishedAt,
      isDemo: n.isDemo,
    }));
  }
  async bySlug(slug: string, lang = 'mr') {
    const n = await this.prisma.newsPost.findUnique({ where: { slug } });
    if (!n || n.deletedAt) throw new NotFoundException();
    return {
      id: n.id,
      slug: n.slug,
      title: pickLocalized(n.title as any, lang as any),
      excerpt: pickLocalized(n.excerpt as any, lang as any),
      body: pickLocalized(n.body as any, lang as any),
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

  async upsert(data: {
    id?: string;
    slug?: string;
    title: object;
    excerpt: object;
    body: object;
    coverUrl?: string;
    published?: boolean;
  }) {
    const slug =
      data.slug ||
      slugify(pickLocalized(data.title as any, 'en') || pickLocalized(data.title as any, 'mr')) ||
      `news-${Date.now()}`;
    if (data.id) {
      return this.prisma.newsPost.update({
        where: { id: data.id },
        data: {
          slug,
          title: data.title as object,
          excerpt: data.excerpt as object,
          body: data.body as object,
          coverUrl: data.coverUrl,
          publishedAt: data.published === false ? null : new Date(),
        },
      });
    }
    return this.prisma.newsPost.create({
      data: {
        slug,
        title: data.title as object,
        excerpt: data.excerpt as object,
        body: data.body as object,
        coverUrl: data.coverUrl,
        publishedAt: data.published === false ? null : new Date(),
      },
    });
  }

  async softDelete(id: string) {
    return this.prisma.newsPost.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }
}
