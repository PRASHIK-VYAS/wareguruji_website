import { OnboardingService } from './onboarding.service';
export declare class OnboardingController {
    private readonly service;
    constructor(service: OnboardingService);
    join(body: unknown): Promise<{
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
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    wa(districtId: string): Promise<{
        data: {
            id: string;
            districtId: string | null;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            regionKey: string | null;
            inviteUrl: string;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
}
