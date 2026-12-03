import { AcademyService } from './academy.service';
export declare class AcademyController {
    private readonly service;
    constructor(service: AcademyService);
    courses(lang?: string): Promise<{
        data: {
            slug: string;
            trackKey: string;
            title: string;
            description: string;
            isSample: boolean;
            modules: {
                id: string;
                title: string;
                lessonCount: number;
                quizCount: number;
            }[];
        }[];
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    course(slug: string, lang?: string): Promise<{
        data: {
            slug: string;
            title: string;
            description: string;
            modules: ({
                lessons: {
                    id: string;
                    createdAt: Date;
                    updatedAt: Date;
                    title: import("@prisma/client/runtime/library").JsonValue;
                    sortOrder: number;
                    body: import("@prisma/client/runtime/library").JsonValue | null;
                    moduleId: string;
                    videoUrl: string | null;
                }[];
                quizzes: ({
                    questions: {
                        options: import("@prisma/client/runtime/library").JsonValue;
                        id: string;
                        createdAt: Date;
                        updatedAt: Date;
                        sortOrder: number;
                        prompt: import("@prisma/client/runtime/library").JsonValue;
                        quizId: string;
                        answerKey: string;
                    }[];
                } & {
                    id: string;
                    createdAt: Date;
                    updatedAt: Date;
                    title: import("@prisma/client/runtime/library").JsonValue;
                    moduleId: string;
                })[];
            } & {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                title: import("@prisma/client/runtime/library").JsonValue;
                sortOrder: number;
                courseId: string;
            })[];
            sessions: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                title: import("@prisma/client/runtime/library").JsonValue;
                startsAt: Date;
                location: import("@prisma/client/runtime/library").JsonValue;
                seats: number;
                courseId: string;
                seatsTaken: number;
            }[];
            isSample: boolean;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    sessions(lang?: string): Promise<{
        data: {
            id: string;
            title: string;
            course: string;
            startsAt: Date;
            seats: number;
            seatsTaken: number;
            location: import("@prisma/client/runtime/library").JsonValue;
        }[];
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    register(id: string, body: {
        name: string;
        mobile: string;
    }): Promise<{
        data: {
            mobile: string;
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            sessionId: string;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
}
