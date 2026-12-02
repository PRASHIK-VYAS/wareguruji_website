import { ForbiddenException, Injectable } from '@nestjs/common';
import { AssessmentRound } from '@prisma/client';
import { PrismaService } from '../../infra/database/prisma.service';
import { pickLocalized, PILLAR_KEYS } from '@wareguruji/shared';

@Injectable()
export class AssessmentsService {
  constructor(private readonly prisma: PrismaService) {}

  private async schoolId(userId: string) {
    const role = await this.prisma.userRole.findFirst({ where: { userId, schoolId: { not: null } } });
    if (!role?.schoolId) throw new ForbiddenException();
    return role.schoolId;
  }

  async questions(lang = 'mr') {
    const qs = await this.prisma.assessmentQuestion.findMany({
      include: { pillar: true },
      orderBy: [{ pillar: { sortOrder: 'asc' } }, { sortOrder: 'asc' }],
    });
    return qs.map((q) => ({
      id: q.id,
      pillarKey: q.pillar.key,
      pillarName: pickLocalized(q.pillar.name as any, lang as any),
      prompt: pickLocalized(q.prompt as any, lang as any),
    }));
  }

  async myAssessments(userId: string) {
    const schoolId = await this.schoolId(userId);
    return this.prisma.assessmentScore.findMany({ where: { schoolId } });
  }

  async submit(userId: string, round: AssessmentRound, answers: Array<{ questionId: string; score: number; photoKey?: string }>) {
    const schoolId = await this.schoolId(userId);
    for (const a of answers) {
      await this.prisma.assessmentAnswer.upsert({
        where: { schoolId_questionId_round: { schoolId, questionId: a.questionId, round } },
        create: { schoolId, questionId: a.questionId, round, score: a.score, photoKey: a.photoKey },
        update: { score: a.score, photoKey: a.photoKey },
      });
    }
    const withPillar = await this.prisma.assessmentAnswer.findMany({
      where: { schoolId, round },
      include: { question: { include: { pillar: true } } },
    });
    const byPillar = new Map<string, number[]>();
    for (const row of withPillar) {
      const key = row.question.pillar.key;
      const arr = byPillar.get(key) || [];
      arr.push(row.score);
      byPillar.set(key, arr);
    }
    for (const key of PILLAR_KEYS) {
      const scores = byPillar.get(key) || [];
      if (!scores.length) continue;
      const average = scores.reduce((a, b) => a + b, 0) / scores.length;
      await this.prisma.assessmentScore.upsert({
        where: { schoolId_pillarKey_round: { schoolId, pillarKey: key, round } },
        create: { schoolId, pillarKey: key, round, average },
        update: { average },
      });
    }
    return this.myAssessments(userId);
  }

  async adminSummary() {
    return this.prisma.assessmentScore.groupBy({
      by: ['pillarKey', 'round'],
      _avg: { average: true },
    });
  }
}
