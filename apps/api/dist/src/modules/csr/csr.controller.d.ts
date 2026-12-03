import { CsrProjectStage } from '@prisma/client';
import { CsrService } from './csr.service';
export declare class CsrController {
    private readonly service;
    constructor(service: CsrService);
    myNeeds(user: {
        userId: string;
    }): Promise<{
        data: {
            status: import("@prisma/client").$Enums.NeedStatus;
            id: string;
            schoolId: string;
            createdAt: Date;
            updatedAt: Date;
            photos: import("@prisma/client/runtime/library").JsonValue | null;
            description: import("@prisma/client/runtime/library").JsonValue;
            category: string;
            estimateInr: number | null;
        }[];
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    createNeed(user: {
        userId: string;
    }, body: any): Promise<{
        data: {
            status: import("@prisma/client").$Enums.NeedStatus;
            id: string;
            schoolId: string;
            createdAt: Date;
            updatedAt: Date;
            photos: import("@prisma/client/runtime/library").JsonValue | null;
            description: import("@prisma/client/runtime/library").JsonValue;
            category: string;
            estimateInr: number | null;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    schoolProjects(user: {
        userId: string;
    }): Promise<{
        data: ({
            company: {
                name: string;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                deletedAt: Date | null;
                slug: string;
                isDemo: boolean;
                logoUrl: string | null;
                description: import("@prisma/client/runtime/library").JsonValue | null;
            };
            stages: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                photos: import("@prisma/client/runtime/library").JsonValue | null;
                completedAt: Date | null;
                projectId: string;
                stage: import("@prisma/client").$Enums.CsrProjectStage;
                dueDate: Date | null;
                notes: string | null;
            }[];
        } & {
            id: string;
            schoolId: string;
            companyId: string;
            createdAt: Date;
            updatedAt: Date;
            isDemo: boolean;
            title: string;
            budgetInr: number | null;
            mouDocUrl: string | null;
            currentStage: import("@prisma/client").$Enums.CsrProjectStage;
        })[];
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    findSchools(districtId?: string, need?: string, level?: string, budgetMax?: string): Promise<{
        data: ({
            district: {
                name: import("@prisma/client/runtime/library").JsonValue;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                code: string;
            };
            needs: {
                status: import("@prisma/client").$Enums.NeedStatus;
                id: string;
                schoolId: string;
                createdAt: Date;
                updatedAt: Date;
                photos: import("@prisma/client/runtime/library").JsonValue | null;
                description: import("@prisma/client/runtime/library").JsonValue;
                category: string;
                estimateInr: number | null;
            }[];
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
        })[];
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    interest(user: {
        userId: string;
    }, body: any): Promise<{
        data: {
            id: string;
            schoolId: string;
            companyId: string;
            createdAt: Date;
            updatedAt: Date;
            message: string | null;
            needId: string | null;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    companyProjects(user: {
        userId: string;
    }): Promise<{
        data: ({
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
            };
            stages: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                photos: import("@prisma/client/runtime/library").JsonValue | null;
                completedAt: Date | null;
                projectId: string;
                stage: import("@prisma/client").$Enums.CsrProjectStage;
                dueDate: Date | null;
                notes: string | null;
            }[];
        } & {
            id: string;
            schoolId: string;
            companyId: string;
            createdAt: Date;
            updatedAt: Date;
            isDemo: boolean;
            title: string;
            budgetInr: number | null;
            mouDocUrl: string | null;
            currentStage: import("@prisma/client").$Enums.CsrProjectStage;
        })[];
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    project(id: string): Promise<{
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
            };
            company: {
                name: string;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                deletedAt: Date | null;
                slug: string;
                isDemo: boolean;
                logoUrl: string | null;
                description: import("@prisma/client/runtime/library").JsonValue | null;
            };
            stages: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                photos: import("@prisma/client/runtime/library").JsonValue | null;
                completedAt: Date | null;
                projectId: string;
                stage: import("@prisma/client").$Enums.CsrProjectStage;
                dueDate: Date | null;
                notes: string | null;
            }[];
        } & {
            id: string;
            schoolId: string;
            companyId: string;
            createdAt: Date;
            updatedAt: Date;
            isDemo: boolean;
            title: string;
            budgetInr: number | null;
            mouDocUrl: string | null;
            currentStage: import("@prisma/client").$Enums.CsrProjectStage;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    match(user: {
        userId: string;
    }, body: any): Promise<{
        data: {
            stages: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                photos: import("@prisma/client/runtime/library").JsonValue | null;
                completedAt: Date | null;
                projectId: string;
                stage: import("@prisma/client").$Enums.CsrProjectStage;
                dueDate: Date | null;
                notes: string | null;
            }[];
        } & {
            id: string;
            schoolId: string;
            companyId: string;
            createdAt: Date;
            updatedAt: Date;
            isDemo: boolean;
            title: string;
            budgetInr: number | null;
            mouDocUrl: string | null;
            currentStage: import("@prisma/client").$Enums.CsrProjectStage;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    stage(id: string, body: {
        stage: CsrProjectStage;
        notes?: string;
    }): Promise<{
        data: {
            id: string;
            schoolId: string;
            companyId: string;
            createdAt: Date;
            updatedAt: Date;
            isDemo: boolean;
            title: string;
            budgetInr: number | null;
            mouDocUrl: string | null;
            currentStage: import("@prisma/client").$Enums.CsrProjectStage;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
}
