import { Role } from '@prisma/client';
import { UsersService } from './users.service';
import { PrismaService } from '../../infra/database/prisma.service';
export declare class UsersController {
    private readonly service;
    private readonly prisma;
    constructor(service: UsersService, prisma: PrismaService);
    list(): Promise<{
        data: ({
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
        })[];
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    role(body: {
        userId: string;
        role: Role;
        schoolId?: string;
        districtId?: string;
        companyId?: string;
    }): Promise<{
        data: {
            role: import("@prisma/client").$Enums.Role;
            id: string;
            userId: string;
            schoolId: string | null;
            districtId: string | null;
            companyId: string | null;
            createdAt: Date;
            updatedAt: Date;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    stars(districtId?: string): Promise<{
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
        } & {
            name: string;
            id: string;
            userId: string | null;
            schoolId: string;
            createdAt: Date;
            updatedAt: Date;
            roleLabel: string | null;
            isStar: boolean;
        })[];
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    contact(body: {
        name: string;
        mobile: string;
        email?: string;
        message: string;
    }): Promise<{
        data: {
            mobile: string;
            name: string;
            id: string;
            userId: string | null;
            createdAt: Date;
            updatedAt: Date;
            email: string | null;
            message: string;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    resources(audience?: string): Promise<{
        data: {
            type: string;
            url: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            audience: import("@prisma/client").$Enums.ResourceAudience;
            title: import("@prisma/client/runtime/library").JsonValue;
            pillarId: string | null;
            levelId: string | null;
            grade: string | null;
            language: string;
        }[];
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    companyProfile(): Promise<{
        data: {
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            slug: string;
            isDemo: boolean;
            logoUrl: string | null;
            description: import("@prisma/client/runtime/library").JsonValue | null;
        } | null;
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
}
