import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infra/database/prisma.service';
import { pickLocalized } from '@wareguruji/shared';

@Injectable()
export class GeographyService {
  constructor(private readonly prisma: PrismaService) {}

  async districts(lang = 'mr') {
    const rows = await this.prisma.district.findMany({
      orderBy: { code: 'asc' },
      include: { talukas: true },
    });
    return rows.map((d) => ({
      id: d.id,
      code: d.code,
      name: pickLocalized(d.name as any, lang as any),
      talukas: d.talukas.map((t) => ({
        id: t.id,
        code: t.code,
        name: pickLocalized(t.name as any, lang as any),
      })),
    }));
  }
}
