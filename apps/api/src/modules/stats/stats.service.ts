import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infra/database/prisma.service';

@Injectable()
export class StatsService {
  constructor(private readonly prisma: PrismaService) {}

  async publicStats() {
    const [schoolsJoined, districts, studentsReached, teachers] = await Promise.all([
      this.prisma.school.count({ where: { status: { in: ['ACTIVE', 'PENDING'] }, deletedAt: null } }),
      this.prisma.school.findMany({
        where: { deletedAt: null },
        distinct: ['districtId'],
        select: { districtId: true },
      }),
      this.prisma.school.aggregate({
        _sum: { studentCount: true },
        where: { deletedAt: null },
      }),
      this.prisma.school.aggregate({
        _sum: { teacherCount: true },
        where: { deletedAt: null },
      }),
    ]);
    return {
      schoolsJoined,
      districts: districts.length,
      studentsReached: studentsReached._sum.studentCount || 0,
      teachersReached: teachers._sum.teacherCount || 0,
      demoNote: 'Counters include demo seed data until launch wipe',
    };
  }

  async adminStats() {
    const [schoolsJoined, districts, waitingReview] = await Promise.all([
      this.prisma.school.count({ where: { deletedAt: null } }),
      this.prisma.school.findMany({ distinct: ['districtId'], select: { districtId: true } }),
      this.prisma.schoolLevelProgress.count({ where: { status: 'SUBMITTED' } }),
    ]);
    return { schoolsJoined, districts: districts.length, waitingReview };
  }
}
