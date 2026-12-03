import { PrismaService } from '../../infra/database/prisma.service';
export declare class PartnersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    list(lang?: string): Promise<{
        id: string;
        slug: string;
        name: string;
        logoUrl: string | null;
        description: string;
        isDemo: boolean;
    }[]>;
    bySlug(slug: string, lang?: string): Promise<{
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
    }>;
    upsert(data: {
        id?: string;
        name: string;
        slug?: string;
        logoUrl?: string;
        description?: object;
    }): Promise<{
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        slug: string;
        isDemo: boolean;
        logoUrl: string | null;
        description: import("@prisma/client/runtime/library").JsonValue | null;
    }>;
    softDelete(id: string): Promise<{
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        slug: string;
        isDemo: boolean;
        logoUrl: string | null;
        description: import("@prisma/client/runtime/library").JsonValue | null;
    }>;
}
