import { StatsService } from './stats.service';
export declare class StatsController {
    private readonly service;
    constructor(service: StatsService);
    publicStats(): Promise<{
        data: {
            schoolsJoined: number;
            districts: number;
            studentsReached: number;
            teachersReached: number;
            demoNote: string;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    adminStats(): Promise<{
        data: {
            schoolsJoined: number;
            districts: number;
            waitingReview: number;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
}
