import { Injectable } from '@nestjs/common';
import { Role } from '@prisma/client';
import { PrismaService } from '../../infra/database/prisma.service';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}
  list() {
    return this.prisma.user.findMany({
      where: { deletedAt: null },
      include: { roles: true },
      orderBy: { createdAt: 'desc' },
      take: 200,
    });
  }
  async assignRole(userId: string, role: Role, scope: { schoolId?: string; districtId?: string; companyId?: string }) {
    return this.prisma.userRole.create({ data: { userId, role, ...scope } });
  }
  starTeachers(districtId?: string) {
    return this.prisma.schoolTeacher.findMany({
      where: { isStar: true, ...(districtId ? { school: { districtId } } : {}) },
      include: { school: { include: { district: true } } },
    });
  }
}
