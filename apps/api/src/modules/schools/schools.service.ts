import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../infra/database/prisma.service';
import { pickLocalized } from '@wareguruji/shared';

@Injectable()
export class SchoolsService {
  constructor(private readonly prisma: PrismaService) {}

  async list(filters: { districtId?: string; level?: number; lang?: string }) {
    const schools = await this.prisma.school.findMany({
      where: {
        deletedAt: null,
        status: { in: ['ACTIVE', 'PENDING'] },
        ...(filters.districtId ? { districtId: filters.districtId } : {}),
        ...(filters.level ? { currentLevel: filters.level } : {}),
      },
      include: {
        district: true,
        taluka: true,
        badges: { include: { badge: true } },
        photos: { where: { consentConfirmed: true }, take: 4 },
      },
      orderBy: { joinedAt: 'desc' },
    });
    return schools.map((s) => ({
      id: s.id,
      name: s.name,
      slug: s.slug,
      villageName: s.villageName,
      currentLevel: s.currentLevel,
      status: s.status,
      studentCount: s.studentCount,
      lat: s.lat,
      lng: s.lng,
      isDemo: s.isDemo,
      district: {
        id: s.district.id,
        name: pickLocalized(s.district.name as any, (filters.lang || 'mr') as any),
      },
      taluka: {
        id: s.taluka.id,
        name: pickLocalized(s.taluka.name as any, (filters.lang || 'mr') as any),
      },
      photoCount: s.photos.length,
    }));
  }

  async bySlug(slug: string, lang = 'mr') {
    const s = await this.prisma.school.findFirst({
      where: { slug, deletedAt: null, publicProfileVisible: true },
      include: {
        district: true,
        taluka: true,
        teachers: true,
        badges: { include: { badge: true } },
        certificates: true,
        photos: { where: { consentConfirmed: true } },
        assessmentScores: true,
      },
    });
    if (!s) throw new NotFoundException('School not found');
    return {
      id: s.id,
      name: s.name,
      slug: s.slug,
      villageName: s.villageName,
      currentLevel: s.currentLevel,
      studentCount: s.studentCount,
      teacherCount: s.teacherCount,
      district: pickLocalized(s.district.name as any, lang as any),
      taluka: pickLocalized(s.taluka.name as any, lang as any),
      teachers: s.teachers.map((t) => ({
        name: t.name,
        roleLabel: t.roleLabel,
        isStar: t.isStar,
      })),
      badges: s.badges.map((b) => ({
        key: b.badge.key,
        name: pickLocalized(b.badge.name as any, lang as any),
      })),
      photos: s.photos.map((p) => ({
        url: p.url,
        caption: p.caption || 'Student activity (name withheld)',
      })),
      assessmentScores: s.assessmentScores,
      // Never expose mobile/email on public profile
    };
  }

  async mySchool(userId: string) {
    const role = await this.prisma.userRole.findFirst({
      where: {
        userId,
        role: { in: ['SCHOOL_PRINCIPAL', 'SCHOOL_TEACHER'] },
        schoolId: { not: null },
      },
    });
    if (!role?.schoolId) return null;
    return this.prisma.school.findUnique({
      where: { id: role.schoolId },
      include: {
        levelProgress: { include: { level: true } },
        badges: { include: { badge: true } },
        district: true,
      },
    });
  }

  async adminList(filters: {
    districtId?: string;
    talukaId?: string;
    level?: number;
    q?: string;
  }) {
    return this.prisma.school.findMany({
      where: {
        deletedAt: null,
        ...(filters.districtId ? { districtId: filters.districtId } : {}),
        ...(filters.talukaId ? { talukaId: filters.talukaId } : {}),
        ...(filters.level != null ? { currentLevel: filters.level } : {}),
        ...(filters.q
          ? { OR: [{ name: { contains: filters.q, mode: 'insensitive' } }, { udiseCode: { contains: filters.q } }] }
          : {}),
      },
      include: { district: true, taluka: true },
      orderBy: { createdAt: 'desc' },
    });
  }
}
