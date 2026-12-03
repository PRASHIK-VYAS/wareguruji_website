import { AssessmentRound } from '@prisma/client';
import { PrismaService } from '../../infra/database/prisma.service';
export declare class AssessmentsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    private schoolId;
    questions(lang?: string): Promise<{
        id: string;
        pillarKey: string;
        pillarName: string;
        prompt: string;
    }[]>;
    myAssessments(userId: string): Promise<{
        id: string;
        schoolId: string;
        createdAt: Date;
        updatedAt: Date;
        pillarKey: string;
        round: import("@prisma/client").$Enums.AssessmentRound;
        average: number;
    }[]>;
    submit(userId: string, round: AssessmentRound, answers: Array<{
        questionId: string;
        score: number;
        photoKey?: string;
    }>): Promise<{
        id: string;
        schoolId: string;
        createdAt: Date;
        updatedAt: Date;
        pillarKey: string;
        round: import("@prisma/client").$Enums.AssessmentRound;
        average: number;
    }[]>;
    adminSummary(): Promise<(import("@prisma/client").Prisma.PickEnumerable<import("@prisma/client").Prisma.AssessmentScoreGroupByOutputType, ("pillarKey" | "round")[]> & {
        _avg: {
            average: number | null;
        };
    })[]>;
}
