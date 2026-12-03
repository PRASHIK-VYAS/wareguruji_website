import { PrismaService } from '../../infra/database/prisma.service';
export declare class AuditLogService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    log(data: {
        actorId?: string;
        action: string;
        entityType: string;
        entityId?: string;
        before?: object;
        after?: object;
    }): import("@prisma/client").Prisma.Prisma__AuditLogClient<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        action: string;
        entityType: string;
        entityId: string | null;
        before: import("@prisma/client/runtime/library").JsonValue | null;
        after: import("@prisma/client/runtime/library").JsonValue | null;
        actorId: string | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
