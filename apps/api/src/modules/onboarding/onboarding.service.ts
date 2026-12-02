import { BadRequestException, Injectable } from '@nestjs/common';
import { JoinSchoolSchema } from '@wareguruji/shared';
import { PrismaService } from '../../infra/database/prisma.service';
import { slugify } from '../../common/utils/slug';
import { AuthService } from '../auth/auth.service';

@Injectable()
export class OnboardingService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auth: AuthService,
  ) {}

  async joinSchool(raw: unknown) {
    const input = JoinSchoolSchema.parse(raw);
    const udiseCode =
      input.udiseCode && input.udiseCode.length >= 8
        ? input.udiseCode
        : `27${Date.now().toString().slice(-9)}`;

    const existing = await this.prisma.school.findUnique({
      where: { udiseCode },
    });
    if (existing) {
      return { school: existing, alreadyExists: true };
    }

    const baseSlug = slugify(input.schoolName) || `school-${udiseCode}`;
    let slug = baseSlug;
    let i = 1;
    while (await this.prisma.school.findUnique({ where: { slug } })) {
      slug = `${baseSlug}-${i++}`;
    }

    let user = await this.prisma.user.findUnique({ where: { mobile: input.mobile } });
    if (!user) {
      user = await this.prisma.user.create({
        data: {
          mobile: input.mobile,
          email: input.email || null,
          name: input.principalName,
        },
      });
    }

    const school = await this.prisma.school.create({
      data: {
        name: input.schoolName,
        udiseCode,
        slug,
        districtId: input.districtId,
        talukaId: input.talukaId,
        villageName: input.villageName,
        studentCount: input.studentCount,
        teacherCount: input.teacherCount,
        status: 'PENDING',
        currentLevel: 0,
        joinedAt: new Date(),
        publicProfileVisible: false,
        teachers: {
          create: [
            { name: input.principalName, roleLabel: 'Principal', userId: user.id },
            { name: input.teacherName, roleLabel: 'Teacher' },
          ],
        },
        photos: {
          create: input.photoKeys.map((key) => ({
            url: key,
            storageKey: key,
            consentConfirmed: input.consentConfirmed,
            consentConfirmedBy: user!.id,
            consentAt: new Date(),
            caption: 'School campus photo',
          })),
        },
      },
    });

    await this.prisma.userRole.create({
      data: {
        userId: user.id,
        role: 'SCHOOL_PRINCIPAL',
        schoolId: school.id,
      },
    });

    // Unlock level scaffolding once levels exist
    const levels = await this.prisma.level.findMany({ orderBy: { number: 'asc' } });
    if (levels.length) {
      await this.prisma.schoolLevelProgress.createMany({
        data: levels.map((l, idx) => ({
          schoolId: school.id,
          levelId: l.id,
          status: idx === 0 ? 'IN_PROGRESS' : 'LOCKED',
        })),
      });
      await this.prisma.school.update({
        where: { id: school.id },
        data: { currentLevel: 1 },
      });
    }

    const wa = await this.prisma.whatsAppGroup.findFirst({
      where: { OR: [{ districtId: input.districtId }, { districtId: null }] },
      orderBy: { districtId: 'desc' },
    });

    await this.prisma.notification.create({
      data: {
        template: 'NEW_SCHOOL',
        channel: 'EMAIL',
        audience: { type: 'admin' },
        body: { mr: `नवीन शाळा: ${school.name}`, en: `New school: ${school.name}` },
        status: 'QUEUED',
      },
    });

    return {
      school,
      whatsappGroupUrl: wa?.inviteUrl || null,
      next: 'OTP_VERIFY_THEN_ASSESSMENT',
    };
  }

  async resolveWhatsapp(districtId: string) {
    const wa = await this.prisma.whatsAppGroup.findFirst({
      where: { OR: [{ districtId }, { districtId: null }] },
    });
    if (!wa) throw new BadRequestException('No WhatsApp group configured');
    return wa;
  }
}
