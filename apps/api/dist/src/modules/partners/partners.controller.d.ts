import { PartnersService } from './partners.service';
export declare class PartnersController {
    private readonly service;
    constructor(service: PartnersService);
    list(lang?: string): Promise<{
        data: {
            id: string;
            slug: string;
            name: string;
            logoUrl: string | null;
            description: string;
            isDemo: boolean;
        }[];
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    one(slug: string, lang?: string): Promise<{
        data: {
            id: string;
            slug: string;
            name: string;
            logoUrl: string | null;
            description: string;
            projects: {
                id: string;
                title: string;
                schoolName: string;
                currentStage: import("@prisma/client").$Enums.CsrProjectStage;
                budgetInr: number | null;
            }[];
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    upsert(body: any): Promise<{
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
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    remove(id: string): Promise<{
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
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
}
