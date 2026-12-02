import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../infra/database/prisma.service';
import { pickLocalized } from '@wareguruji/shared';

@Injectable()
export class CampaignsService {
  constructor(private readonly prisma: PrismaService) {}
  async list(lang = 'mr') {
    const rows = await this.prisma.campaign.findMany({ orderBy: { createdAt: 'desc' } });
    return rows.map((c) => ({
      slug: c.slug,
      title: pickLocalized(c.title as any, lang as any),
      goal: pickLocalized(c.goal as any, lang as any),
      progress: c.progress,
      target: c.target,
      coverUrl: c.coverUrl,
      isSample: c.isSample,
    }));
  }
  async bySlug(slug: string, lang = 'mr') {
    const c = await this.prisma.campaign.findUnique({ where: { slug } });
    if (!c) throw new NotFoundException();
    return {
      ...c,
      title: pickLocalized(c.title as any, lang as any),
      goal: pickLocalized(c.goal as any, lang as any),
    };
  }
}
