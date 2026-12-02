import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../infra/database/prisma.service';
import { pickLocalized } from '@wareguruji/shared';
import { slugify } from '../../common/utils/slug';

@Injectable()
export class PartnersService {
  constructor(private readonly prisma: PrismaService) {}
  async list(lang = 'mr') {
    const rows = await this.prisma.company.findMany({ where: { deletedAt: null } });
    return rows.map((c) => ({
      id: c.id,
      slug: c.slug,
      name: c.name,
      logoUrl: c.logoUrl,
      description: pickLocalized((c.description as any) || { mr: c.name }, lang as any),
      isDemo: c.isDemo,
    }));
  }
  async bySlug(slug: string, lang = 'mr') {
    const c = await this.prisma.company.findUnique({
      where: { slug },
      include: { projects: { include: { school: true, stages: true } } },
    });
    if (!c || c.deletedAt) throw new NotFoundException();
    return {
      id: c.id,
      slug: c.slug,
      name: c.name,
      logoUrl: c.logoUrl,
      description: pickLocalized((c.description as any) || { mr: c.name }, lang as any),
      projects: c.projects.map((p) => ({
        id: p.id,
        title: p.title,
        schoolName: p.school.name,
        currentStage: p.currentStage,
        budgetInr: p.budgetInr,
      })),
    };
  }

  async upsert(data: {
    id?: string;
    name: string;
    slug?: string;
    logoUrl?: string;
    description?: object;
  }) {
    const slug = data.slug || slugify(data.name) || `partner-${Date.now()}`;
    if (data.id) {
      return this.prisma.company.update({
        where: { id: data.id },
        data: {
          name: data.name,
          slug,
          logoUrl: data.logoUrl,
          description: data.description as object,
        },
      });
    }
    return this.prisma.company.upsert({
      where: { slug },
      create: {
        name: data.name,
        slug,
        logoUrl: data.logoUrl,
        description: (data.description || { mr: data.name, en: data.name }) as object,
      },
      update: {
        name: data.name,
        logoUrl: data.logoUrl,
        description: data.description as object,
      },
    });
  }

  async softDelete(id: string) {
    return this.prisma.company.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }
}
