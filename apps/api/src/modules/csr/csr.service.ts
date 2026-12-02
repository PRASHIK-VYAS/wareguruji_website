import { ForbiddenException, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { CsrProjectStage } from '@prisma/client';
import { PrismaService } from '../../infra/database/prisma.service';

const STAGE_ORDER: CsrProjectStage[] = [
  'PROPOSAL', 'APPROVED', 'FUNDS_RELEASED', 'WORK_STARTED', 'MIDWAY_PHOTOS', 'COMPLETED', 'REPORT_SENT',
];

@Injectable()
export class CsrService {
  private readonly logger = new Logger(CsrService.name);
  constructor(private readonly prisma: PrismaService) {}

  private async schoolId(userId: string) {
    const role = await this.prisma.userRole.findFirst({ where: { userId, schoolId: { not: null } } });
    if (!role?.schoolId) throw new ForbiddenException();
    return role.schoolId;
  }

  private async companyId(userId: string) {
    const role = await this.prisma.userRole.findFirst({ where: { userId, companyId: { not: null } } });
    if (!role?.companyId) throw new ForbiddenException();
    return role.companyId;
  }

  async createNeed(userId: string, data: { category: string; description: object; estimateInr?: number; photos?: object }) {
    const schoolId = await this.schoolId(userId);
    return this.prisma.schoolNeed.create({ data: { schoolId, ...data, description: data.description as any, photos: data.photos as any } });
  }

  async myNeeds(userId: string) {
    const schoolId = await this.schoolId(userId);
    return this.prisma.schoolNeed.findMany({ where: { schoolId }, orderBy: { createdAt: 'desc' } });
  }

  async companySchools(filters: { districtId?: string; need?: string; level?: number; budgetMax?: number }) {
    return this.prisma.school.findMany({
      where: {
        deletedAt: null,
        publicProfileVisible: true,
        ...(filters.districtId ? { districtId: filters.districtId } : {}),
        ...(filters.level != null ? { currentLevel: filters.level } : {}),
        needs: {
          some: {
            status: 'OPEN',
            ...(filters.need ? { category: filters.need } : {}),
            ...(filters.budgetMax != null ? { estimateInr: { lte: filters.budgetMax } } : {}),
          },
        },
      },
      include: { needs: { where: { status: 'OPEN' } }, district: true },
    });
  }

  async showInterest(userId: string, body: { schoolId: string; needId?: string; message?: string }) {
    const companyId = await this.companyId(userId);
    const interest = await this.prisma.csrInterest.create({ data: { companyId, ...body } });
    await this.prisma.notification.create({
      data: {
        template: 'CSR_INTEREST',
        channel: 'EMAIL',
        audience: { type: 'admin' },
        body: { en: `CSR interest on school ${body.schoolId}` },
        status: 'QUEUED',
      },
    });
    return interest;
  }

  async companyProjects(userId: string) {
    const companyId = await this.companyId(userId);
    return this.prisma.csrProject.findMany({
      where: { companyId },
      include: { school: true, stages: { orderBy: { createdAt: 'asc' } } },
    });
  }

  async schoolProjects(userId: string) {
    const schoolId = await this.schoolId(userId);
    return this.prisma.csrProject.findMany({
      where: { schoolId },
      include: { company: true, stages: true },
    });
  }

  async match(adminId: string, body: { schoolId: string; companyId: string; title: string; budgetInr?: number }) {
    const project = await this.prisma.csrProject.create({
      data: {
        schoolId: body.schoolId,
        companyId: body.companyId,
        title: body.title,
        budgetInr: body.budgetInr,
        currentStage: 'PROPOSAL',
        stages: { create: { stage: 'PROPOSAL', dueDate: new Date(Date.now() + 7 * 86400000) } },
      },
      include: { stages: true },
    });
    await this.prisma.schoolNeed.updateMany({
      where: { schoolId: body.schoolId, status: 'OPEN' },
      data: { status: 'MATCHED' },
    });
    this.logger.log(`CSR reminder scheduled for project ${project.id}`);
    await this.prisma.auditLog.create({
      data: { actorId: adminId, action: 'CSR_MATCH', entityType: 'CsrProject', entityId: project.id, after: body as any },
    });
    return project;
  }

  async updateStage(projectId: string, stage: CsrProjectStage, notes?: string) {
    if (!STAGE_ORDER.includes(stage)) throw new NotFoundException();
    const project = await this.prisma.csrProject.update({
      where: { id: projectId },
      data: { currentStage: stage },
    });
    await this.prisma.projectStageEvent.create({
      data: { projectId, stage, notes, completedAt: new Date() },
    });
    return project;
  }

  async project(id: string) {
    const p = await this.prisma.csrProject.findUnique({
      where: { id },
      include: { school: true, company: true, stages: true },
    });
    if (!p) throw new NotFoundException();
    return p;
  }
}
