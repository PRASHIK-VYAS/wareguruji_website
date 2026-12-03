import { PrismaService } from '../../infra/database/prisma.service';
export declare class EventsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    list(lang?: string): Promise<{
        id: string;
        slug: string;
        title: string;
        description: string;
        startsAt: Date;
        endsAt: Date | null;
        seats: number | null;
    }[]>;
    register(eventId: string, body: {
        name: string;
        mobile: string;
        email?: string;
    }): Promise<{
        mobile: string;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        email: string | null;
        eventId: string;
    }>;
}
