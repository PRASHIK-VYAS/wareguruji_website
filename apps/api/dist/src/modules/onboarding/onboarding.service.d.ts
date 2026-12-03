import { PrismaService } from '../../infra/database/prisma.service';
import { AuthService } from '../auth/auth.service';
export declare class OnboardingService {
    private readonly prisma;
    private readonly auth;
    constructor(prisma: PrismaService, auth: AuthService);
    joinSchool(raw: unknown): Promise<{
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
        alreadyExists: boolean;
        whatsappGroupUrl?: undefined;
        next?: undefined;
    } | {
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
        whatsappGroupUrl: string | null;
        next: string;
        alreadyExists?: undefined;
    }>;
    resolveWhatsapp(districtId: string): Promise<{
        id: string;
        districtId: string | null;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        regionKey: string | null;
        inviteUrl: string;
    }>;
}
