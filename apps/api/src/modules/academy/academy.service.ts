import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../infra/database/prisma.service';
import { pickLocalized } from '@wareguruji/shared';

@Injectable()
export class AcademyService {
  constructor(private readonly prisma: PrismaService) {}
  async courses(lang = 'mr') {
    const rows = await this.prisma.course.findMany({ include: { modules: { include: { lessons: true, quizzes: true } } } });
    return rows.map((c) => ({
      slug: c.slug,
      trackKey: c.trackKey,
      title: pickLocalized(c.title as any, lang as any),
      description: pickLocalized(c.description as any, lang as any),
      isSample: c.isSample,
      modules: c.modules.map((m) => ({
        id: m.id,
        title: pickLocalized(m.title as any, lang as any),
        lessonCount: m.lessons.length,
        quizCount: m.quizzes.length,
      })),
    }));
  }
  async course(slug: string, lang = 'mr') {
    const c = await this.prisma.course.findUnique({
      where: { slug },
      include: { modules: { include: { lessons: true, quizzes: { include: { questions: true } } }, orderBy: { sortOrder: 'asc' } }, sessions: true },
    });
    if (!c) throw new NotFoundException();
    return {
      slug: c.slug,
      title: pickLocalized(c.title as any, lang as any),
      description: pickLocalized(c.description as any, lang as any),
      modules: c.modules,
      sessions: c.sessions,
      isSample: c.isSample,
    };
  }
  async sessions(lang = 'mr') {
    const rows = await this.prisma.trainingSession.findMany({ include: { course: true }, orderBy: { startsAt: 'asc' } });
    return rows.map((s) => ({
      id: s.id,
      title: pickLocalized(s.title as any, lang as any),
      course: pickLocalized(s.course.title as any, lang as any),
      startsAt: s.startsAt,
      seats: s.seats,
      seatsTaken: s.seatsTaken,
      location: s.location,
    }));
  }
  async registerSession(sessionId: string, body: { name: string; mobile: string }) {
    const reg = await this.prisma.sessionRegistration.create({ data: { sessionId, ...body } });
    await this.prisma.trainingSession.update({
      where: { id: sessionId },
      data: { seatsTaken: { increment: 1 } },
    });
    return reg;
  }
}
