import { LevelsService } from './levels.service';
export declare class LevelsController {
    private readonly service;
    constructor(service: LevelsService);
    journey(user: {
        userId: string;
    }, lang?: string): Promise<{
        data: {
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
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    level(user: {
        userId: string;
    }, n: string, lang?: string): Promise<{
        data: {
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
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    complete(user: {
        userId: string;
    }, id: string, body: {
        payload?: unknown;
    }): Promise<{
        data: {
            id: string;
            schoolId: string;
            createdAt: Date;
            updatedAt: Date;
            taskId: string;
            completedAt: Date;
            payload: import("@prisma/client/runtime/library").JsonValue | null;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    submit(user: {
        userId: string;
    }, n: string, body: {
        answers: unknown;
        uploadKeys?: string[];
    }): Promise<{
        data: {
            id: string;
            schoolId: string;
            createdAt: Date;
            updatedAt: Date;
            answers: import("@prisma/client/runtime/library").JsonValue;
            uploadKeys: import("@prisma/client/runtime/library").JsonValue | null;
            progressId: string;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    queue(): Promise<{
        data: ({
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
        })[];
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    decide(user: {
        userId: string;
    }, id: string, body: {
        decision: 'APPROVED' | 'SENT_BACK';
        comment?: string;
    }): Promise<{
        data: {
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
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
}
