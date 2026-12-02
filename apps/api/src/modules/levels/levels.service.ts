import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../infra/database/prisma.service';
import { pickLocalized } from '@wareguruji/shared';

@Injectable()
export class LevelsService {
  constructor(private readonly prisma: PrismaService) {}

  private async schoolIdForUser(userId: string) {
    const role = await this.prisma.userRole.findFirst({
      where: { userId, schoolId: { not: null } },
    });
    if (!role?.schoolId) throw new ForbiddenException('No school scope');
    return role.schoolId;
  }

  async journey(userId: string, lang = 'mr') {
    const schoolId = await this.schoolIdForUser(userId);
    const school = await this.prisma.school.findUnique({ where: { id: schoolId } });
    const progress = await this.prisma.schoolLevelProgress.findMany({
      where: { schoolId },
      include: { level: true },
      orderBy: { level: { number: 'asc' } },
    });
    const pillars = await this.prisma.pillar.findMany({ orderBy: { sortOrder: 'asc' } });
    return {
      school,
      levels: progress.map((p) => ({
        number: p.level.number,
        name: pickLocalized(p.level.name as any, lang as any),
        status: p.status,
        progressId: p.id,
      })),
      pillars: pillars.map((p) => ({
        key: p.key,
        name: pickLocalized(p.name as any, lang as any),
      })),
    };
  }

  async levelDetail(userId: string, levelNumber: number, lang = 'mr') {
    const schoolId = await this.schoolIdForUser(userId);
    const level = await this.prisma.level.findUnique({
      where: { number: levelNumber },
      include: {
        tasks: { include: { pillar: true, questions: true }, orderBy: [{ weekNo: 'asc' }, { sortOrder: 'asc' }] },
      },
    });
    if (!level) throw new NotFoundException();
    const progress = await this.prisma.schoolLevelProgress.findUnique({
      where: { schoolId_levelId: { schoolId, levelId: level.id } },
    });
    const completions = await this.prisma.taskCompletion.findMany({
      where: { schoolId, taskId: { in: level.tasks.map((t) => t.id) } },
    });
    const done = new Set(completions.map((c) => c.taskId));
    return {
      level: {
        number: level.number,
        name: pickLocalized(level.name as any, lang as any),
        status: progress?.status,
      },
      tasksDone: done.size,
      tasksTotal: level.tasks.length,
      weeks: this.groupByWeek(level.tasks, done, lang),
    };
  }

  private groupByWeek(tasks: any[], done: Set<string>, lang: string) {
    const map = new Map<number, any[]>();
    for (const t of tasks) {
      const list = map.get(t.weekNo) || [];
      list.push({
        id: t.id,
        type: t.type,
        title: pickLocalized(t.title as any, lang as any),
        body: pickLocalized(t.body as any, lang as any),
        pillar: pickLocalized(t.pillar.name as any, lang as any),
        pillarKey: t.pillar.key,
        isSample: t.isSample,
        completed: done.has(t.id),
        questions: t.questions.map((q: any) => pickLocalized(q.prompt as any, lang as any)),
      });
      map.set(t.weekNo, list);
    }
    return [...map.entries()].map(([weekNo, tasks]) => ({ weekNo, tasks }));
  }

  async completeTask(userId: string, taskId: string, payload?: unknown) {
    const schoolId = await this.schoolIdForUser(userId);
    return this.prisma.taskCompletion.upsert({
      where: { schoolId_taskId: { schoolId, taskId } },
      create: { schoolId, taskId, payload: payload as any },
      update: { payload: payload as any, completedAt: new Date() },
    });
  }

  async submitLevel(userId: string, levelNumber: number, answers: unknown, uploadKeys?: string[]) {
    const schoolId = await this.schoolIdForUser(userId);
    const level = await this.prisma.level.findUnique({ where: { number: levelNumber } });
    if (!level) throw new NotFoundException();
    const progress = await this.prisma.schoolLevelProgress.findUnique({
      where: { schoolId_levelId: { schoolId, levelId: level.id } },
    });
    if (!progress || !['IN_PROGRESS', 'SENT_BACK'].includes(progress.status)) {
      throw new BadRequestException('Level not open for submission');
    }
    const submission = await this.prisma.submission.create({
      data: {
        schoolId,
        progressId: progress.id,
        answers: answers as any,
        uploadKeys: uploadKeys as any,
      },
    });
    await this.prisma.schoolLevelProgress.update({
      where: { id: progress.id },
      data: { status: 'SUBMITTED', submittedAt: new Date() },
    });
    return submission;
  }

  async reviewQueue() {
    return this.prisma.schoolLevelProgress.findMany({
      where: { status: 'SUBMITTED' },
      include: {
        school: { include: { district: true } },
        level: true,
        submissions: { orderBy: { createdAt: 'desc' }, take: 1 },
      },
      orderBy: { submittedAt: 'asc' },
    });
  }

  async decide(
    reviewerId: string,
    progressId: string,
    decision: 'APPROVED' | 'SENT_BACK',
    comment?: string,
  ) {
    const progress = await this.prisma.schoolLevelProgress.findUnique({
      where: { id: progressId },
      include: { level: true, school: true, submissions: { orderBy: { createdAt: 'desc' }, take: 1 } },
    });
    if (!progress) throw new NotFoundException();
    const submission = progress.submissions[0];
    if (!submission) throw new BadRequestException('No submission');

    await this.prisma.review.create({
      data: {
        submissionId: submission.id,
        progressId,
        reviewerId,
        decision,
        comment,
      },
    });

    if (decision === 'SENT_BACK') {
      return this.prisma.schoolLevelProgress.update({
        where: { id: progressId },
        data: { status: 'SENT_BACK' },
      });
    }

    await this.prisma.schoolLevelProgress.update({
      where: { id: progressId },
      data: { status: 'APPROVED', approvedAt: new Date() },
    });

    const badge = await this.prisma.badge.findFirst({
      where: { levelId: progress.levelId },
    });
    if (badge) {
      await this.prisma.schoolBadge.upsert({
        where: { schoolId_badgeId: { schoolId: progress.schoolId, badgeId: badge.id } },
        create: { schoolId: progress.schoolId, badgeId: badge.id },
        update: {},
      });
    }

    const nextLevel = await this.prisma.level.findUnique({
      where: { number: progress.level.number + 1 },
    });
    if (nextLevel) {
      await this.prisma.schoolLevelProgress.updateMany({
        where: { schoolId: progress.schoolId, levelId: nextLevel.id },
        data: { status: 'IN_PROGRESS' },
      });
      await this.prisma.school.update({
        where: { id: progress.schoolId },
        data: { currentLevel: nextLevel.number, publicProfileVisible: true, status: 'ACTIVE' },
      });
    } else {
      // Level 10 complete
      await this.prisma.certificate.create({
        data: {
          schoolId: progress.schoolId,
          type: 'MISSION_SCHOOL',
          title: {
            mr: 'मिशन शाळा प्रमाणपत्र',
            en: 'Mission School Certificate',
            hi: 'मिशन स्कूल प्रमाणपत्र',
          },
        },
      });
      const missionBadge = await this.prisma.badge.findUnique({ where: { key: 'mission_school' } });
      if (missionBadge) {
        await this.prisma.schoolBadge.upsert({
          where: {
            schoolId_badgeId: { schoolId: progress.schoolId, badgeId: missionBadge.id },
          },
          create: { schoolId: progress.schoolId, badgeId: missionBadge.id },
          update: {},
        });
      }
      await this.prisma.school.update({
        where: { id: progress.schoolId },
        data: { currentLevel: 10, status: 'ACTIVE', publicProfileVisible: true },
      });
    }

    await this.prisma.auditLog.create({
      data: {
        actorId: reviewerId,
        action: `LEVEL_${decision}`,
        entityType: 'SchoolLevelProgress',
        entityId: progressId,
        after: { decision, comment },
      },
    });

    return { ok: true };
  }
}
