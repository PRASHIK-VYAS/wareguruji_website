import { PrismaService } from '../../infra/database/prisma.service';
export declare class StatsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    publicStats(): Promise<{
        schoolsJoined: number;
        districts: number;
        studentsReached: number;
        teachersReached: number;
        demoNote: string;
    }>;
    adminStats(): Promise<{
        schoolsJoined: number;
        districts: number;
        waitingReview: number;
    }>;
}
