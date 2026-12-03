import { CsrProjectStage } from '@prisma/client';
import { PrismaService } from '../../infra/database/prisma.service';
export declare class CsrService {
    private readonly prisma;
    private readonly logger;
    constructor(prisma: PrismaService);
    private schoolId;
    private companyId;
    createNeed(userId: string, data: {
        category: string;
        description: object;
        estimateInr?: number;
        photos?: object;
    }): Promise<{
        status: import("@prisma/client").$Enums.NeedStatus;
        id: string;
        schoolId: string;
        createdAt: Date;
        updatedAt: Date;
        photos: import("@prisma/client/runtime/library").JsonValue | null;
        description: import("@prisma/client/runtime/library").JsonValue;
        category: string;
        estimateInr: number | null;
    }>;
    myNeeds(userId: string): Promise<{
        status: import("@prisma/client").$Enums.NeedStatus;
        id: string;
        schoolId: string;
        createdAt: Date;
        updatedAt: Date;
        photos: import("@prisma/client/runtime/library").JsonValue | null;
        description: import("@prisma/client/runtime/library").JsonValue;
        category: string;
        estimateInr: number | null;
    }[]>;
    companySchools(filters: {
        districtId?: string;
        need?: string;
        level?: number;
        budgetMax?: number;
    }): Promise<({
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
    })[]>;
    showInterest(userId: string, body: {
        schoolId: string;
        needId?: string;
        message?: string;
    }): Promise<{
        id: string;
        schoolId: string;
        companyId: string;
        createdAt: Date;
        updatedAt: Date;
        message: string | null;
        needId: string | null;
    }>;
    companyProjects(userId: string): Promise<({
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
    })[]>;
    schoolProjects(userId: string): Promise<({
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
    })[]>;
    match(adminId: string, body: {
        schoolId: string;
        companyId: string;
        title: string;
        budgetInr?: number;
    }): Promise<{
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
    }>;
    updateStage(projectId: string, stage: CsrProjectStage, notes?: string): Promise<{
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
    }>;
    project(id: string): Promise<{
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
    }>;
}
