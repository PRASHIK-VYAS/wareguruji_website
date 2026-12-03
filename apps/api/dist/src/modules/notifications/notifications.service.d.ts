import { NotificationChannel } from '@prisma/client';
import { PrismaService } from '../../infra/database/prisma.service';
export declare class NotificationsService {
    private readonly prisma;
    private readonly logger;
    constructor(prisma: PrismaService);
    broadcast(actorId: string, body: {
        template: string;
        channel: NotificationChannel;
        audience: object;
        content: object;
    }): Promise<{
        status: import("@prisma/client").$Enums.NotificationStatus;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        audience: import("@prisma/client/runtime/library").JsonValue;
        body: import("@prisma/client/runtime/library").JsonValue;
        actorId: string | null;
        template: string;
        channel: import("@prisma/client").$Enums.NotificationChannel;
    }>;
}
