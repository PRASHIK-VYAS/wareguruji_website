import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infra/database/prisma.service';
import { pickLocalized } from '@wareguruji/shared';

@Injectable()
export class EventsService {
  constructor(private readonly prisma: PrismaService) {}
  async list(lang = 'mr') {
    const rows = await this.prisma.event.findMany({ orderBy: { startsAt: 'asc' } });
    return rows.map((e) => ({
      id: e.id,
      slug: e.slug,
      title: pickLocalized(e.title as any, lang as any),
      description: pickLocalized(e.description as any, lang as any),
      startsAt: e.startsAt,
      endsAt: e.endsAt,
      seats: e.seats,
    }));
  }
  async register(eventId: string, body: { name: string; mobile: string; email?: string }) {
    return this.prisma.eventRegistration.create({ data: { eventId, ...body } });
  }
}
