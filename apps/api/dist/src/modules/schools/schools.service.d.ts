import { PrismaService } from '../../infra/database/prisma.service';
export declare class SchoolsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    list(filters: {
        districtId?: string;
        level?: number;
        lang?: string;
    }): Promise<{
        id: string;
        name: string;
        slug: string;
        villageName: string;
        currentLevel: number;
        status: import("@prisma/client").$Enums.SchoolStatus;
        studentCount: number;
        lat: number | null;
        lng: number | null;
        isDemo: boolean;
        district: {
            id: string;
            name: string;
        };
        taluka: {
            id: string;
            name: string;
        };
        photoCount: number;
    }[]>;
    bySlug(slug: string, lang?: string): Promise<{
        id: string;
        name: string;
        slug: string;
        villageName: string;
        currentLevel: number;
        studentCount: number;
        teacherCount: number;
        district: string;
        taluka: string;
        teachers: {
            name: string;
            roleLabel: string | null;
            isStar: boolean;
        }[];
        badges: {
            key: string;
            name: string;
        }[];
        photos: {
            url: string;
            caption: string;
        }[];
        assessmentScores: {
            id: string;
            schoolId: string;
            createdAt: Date;
            updatedAt: Date;
            pillarKey: string;
            round: import("@prisma/client").$Enums.AssessmentRound;
            average: number;
        }[];
    }>;
    mySchool(userId: string): Promise<({
        district: {
            name: import("@prisma/client/runtime/library").JsonValue;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            code: string;
        };
        levelProgress: ({
            level: {
                number: number;
                name: import("@prisma/client/runtime/library").JsonValue;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                description: import("@prisma/client/runtime/library").JsonValue;
            };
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
        badges: ({
            badge: {
                name: import("@prisma/client/runtime/library").JsonValue;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                levelId: string | null;
                description: import("@prisma/client/runtime/library").JsonValue;
                key: string;
            };
        } & {
            id: string;
            schoolId: string;
            createdAt: Date;
            updatedAt: Date;
            badgeId: string;
            awardedAt: Date;
        })[];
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
    }) | null>;
    adminList(filters: {
        districtId?: string;
        talukaId?: string;
        level?: number;
        q?: string;
    }): Promise<({
        district: {
            name: import("@prisma/client/runtime/library").JsonValue;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            code: string;
        };
        taluka: {
            name: import("@prisma/client/runtime/library").JsonValue;
            id: string;
            districtId: string;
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
    })[]>;
}
