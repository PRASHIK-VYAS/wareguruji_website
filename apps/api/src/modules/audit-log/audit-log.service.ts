import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infra/database/prisma.service';

@Injectable()
export class AuditLogService {
  constructor(private readonly prisma: PrismaService) {}
  log(data: { actorId?: string; action: string; entityType: string; entityId?: string; before?: object; after?: object }) {
    return this.prisma.auditLog.create({ data: data as any });
  }
}
