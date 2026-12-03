import { PrismaService } from '../../infra/database/prisma.service';
export declare class LevelsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    private schoolIdForUser;
    journey(userId: string, lang?: string): Promise<{
        school: {
            status: import("@prisma/client").$Enums.SchoolStatus;
            name: string;
            id: string;
            districtId: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            udiseCode: string;
            slug: string;
            talukaId: string;
            villageName: string;
            studentCount: number;
            teacherCount: number;
            currentLevel: number;
            publicProfileVisible: boolean;
            lat: number | null;
            lng: number | null;
            joinedAt: Date | null;
            isDemo: boolean;
        } | null;
        levels: {
            number: number;
            name: string;
            status: import("@prisma/client").$Enums.LevelProgressStatus;
            progressId: string;
        }[];
        pillars: {
            key: string;
            name: string;
        }[];
    }>;
    levelDetail(userId: string, levelNumber: number, lang?: string): Promise<{
        level: {
            number: number;
            name: string;
            status: import("@prisma/client").$Enums.LevelProgressStatus | undefined;
        };
        tasksDone: number;
        tasksTotal: number;
        weeks: {
            weekNo: number;
            tasks: any[];
        }[];
    }>;
    private groupByWeek;
    completeTask(userId: string, taskId: string, payload?: unknown): Promise<{
        id: string;
        schoolId: string;
        createdAt: Date;
        updatedAt: Date;
        taskId: string;
        completedAt: Date;
        payload: import("@prisma/client/runtime/library").JsonValue | null;
    }>;
    submitLevel(userId: string, levelNumber: number, answers: unknown, uploadKeys?: string[]): Promise<{
        id: string;
        schoolId: string;
        createdAt: Date;
        updatedAt: Date;
        answers: import("@prisma/client/runtime/library").JsonValue;
        uploadKeys: import("@prisma/client/runtime/library").JsonValue | null;
        progressId: string;
    }>;
    reviewQueue(): Promise<({
        school: {
            district: {
                name: import("@prisma/client/runtime/library").JsonValue;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                code: string;
            };
        } & {
            status: import("@prisma/client").$Enums.SchoolStatus;
            name: string;
            id: string;
            districtId: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            udiseCode: string;
            slug: string;
            talukaId: string;
            villageName: string;
            studentCount: number;
            teacherCount: number;
            currentLevel: number;
            publicProfileVisible: boolean;
            lat: number | null;
            lng: number | null;
            joinedAt: Date | null;
            isDemo: boolean;
        };
        level: {
            number: number;
            name: import("@prisma/client/runtime/library").JsonValue;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            description: import("@prisma/client/runtime/library").JsonValue;
        };
        submissions: {
            id: string;
            schoolId: string;
            createdAt: Date;
            updatedAt: Date;
            answers: import("@prisma/client/runtime/library").JsonValue;
            uploadKeys: import("@prisma/client/runtime/library").JsonValue | null;
            progressId: string;
        }[];
    } & {
        status: import("@prisma/client").$Enums.LevelProgressStatus;
        id: string;
        schoolId: string;
        createdAt: Date;
        updatedAt: Date;
        levelId: string;
        submittedAt: Date | null;
        approvedAt: Date | null;
    })[]>;
    decide(reviewerId: string, progressId: string, decision: 'APPROVED' | 'SENT_BACK', comment?: string): Promise<{
        status: import("@prisma/client").$Enums.LevelProgressStatus;
        id: string;
        schoolId: string;
        createdAt: Date;
        updatedAt: Date;
        levelId: string;
        submittedAt: Date | null;
        approvedAt: Date | null;
    } | {
        ok: boolean;
    }>;
}
