import { Role } from '@prisma/client';
import { PrismaService } from '../../infra/database/prisma.service';
export declare class UsersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    list(): import("@prisma/client").Prisma.PrismaPromise<({
        roles: {
            role: import("@prisma/client").$Enums.Role;
            id: string;
            userId: string;
            schoolId: string | null;
            districtId: string | null;
            companyId: string | null;
            createdAt: Date;
            updatedAt: Date;
        }[];
    } & {
        mobile: string;
        name: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        email: string | null;
        passwordHash: string | null;
        preferredLang: string;
        isActive: boolean;
        email2faEnabled: boolean;
        deletedAt: Date | null;
    })[]>;
    assignRole(userId: string, role: Role, scope: {
        schoolId?: string;
        districtId?: string;
        companyId?: string;
    }): Promise<{
        role: import("@prisma/client").$Enums.Role;
        id: string;
        userId: string;
        schoolId: string | null;
        districtId: string | null;
        companyId: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    starTeachers(districtId?: string): import("@prisma/client").Prisma.PrismaPromise<({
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
    } & {
        name: string;
        id: string;
        userId: string | null;
        schoolId: string;
        createdAt: Date;
        updatedAt: Date;
        roleLabel: string | null;
        isStar: boolean;
    })[]>;
}
