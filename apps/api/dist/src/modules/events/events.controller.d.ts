import { EventsService } from './events.service';
export declare class EventsController {
    private readonly service;
    constructor(service: EventsService);
    list(lang?: string): Promise<{
        data: {
            id: string;
            slug: string;
            title: string;
            description: string;
            startsAt: Date;
            endsAt: Date | null;
            seats: number | null;
        }[];
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    register(id: string, body: {
        name: string;
        mobile: string;
        email?: string;
    }): Promise<{
        data: {
            mobile: string;
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            email: string | null;
            eventId: string;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
}
