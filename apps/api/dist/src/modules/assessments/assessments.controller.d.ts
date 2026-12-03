import { AssessmentRound } from '@prisma/client';
import { AssessmentsService } from './assessments.service';
export declare class AssessmentsController {
    private readonly service;
    constructor(service: AssessmentsService);
    questions(lang?: string): Promise<{
        data: {
            id: string;
            pillarKey: string;
            pillarName: string;
            prompt: string;
        }[];
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    mine(user: {
        userId: string;
    }): Promise<{
        data: {
            id: string;
            schoolId: string;
            createdAt: Date;
            updatedAt: Date;
            pillarKey: string;
            round: import("@prisma/client").$Enums.AssessmentRound;
            average: number;
        }[];
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    submit(user: {
        userId: string;
    }, body: {
        round: AssessmentRound;
        answers: Array<{
            questionId: string;
            score: number;
            photoKey?: string;
        }>;
    }): Promise<{
        data: {
            id: string;
            schoolId: string;
            createdAt: Date;
            updatedAt: Date;
            pillarKey: string;
            round: import("@prisma/client").$Enums.AssessmentRound;
            average: number;
        }[];
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    summary(): Promise<{
        data: (import("@prisma/client").Prisma.PickEnumerable<import("@prisma/client").Prisma.AssessmentScoreGroupByOutputType, ("pillarKey" | "round")[]> & {
            _avg: {
                average: number | null;
            };
        })[];
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
}
