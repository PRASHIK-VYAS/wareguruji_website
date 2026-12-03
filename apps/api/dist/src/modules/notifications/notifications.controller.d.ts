import { NotificationsService } from './notifications.service';
export declare class NotificationsController {
    private readonly service;
    constructor(service: NotificationsService);
    create(user: {
        userId: string;
    }, body: any): Promise<{
        data: {
            status: import("@prisma/client").$Enums.NotificationStatus;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            audience: import("@prisma/client/runtime/library").JsonValue;
            body: import("@prisma/client/runtime/library").JsonValue;
            actorId: string | null;
            template: string;
            channel: import("@prisma/client").$Enums.NotificationChannel;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
}
