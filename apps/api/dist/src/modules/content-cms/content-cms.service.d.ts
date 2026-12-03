import { PrismaService } from '../../infra/database/prisma.service';
export declare class ContentCmsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    page(pageKey: string): Promise<{
        sections: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            key: string;
            sortOrder: number;
            pageId: string;
            blocks: import("@prisma/client/runtime/library").JsonValue;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: import("@prisma/client/runtime/library").JsonValue;
        key: string;
    }>;
    listPages(): Promise<({
        sections: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            key: string;
            sortOrder: number;
            pageId: string;
            blocks: import("@prisma/client/runtime/library").JsonValue;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: import("@prisma/client/runtime/library").JsonValue;
        key: string;
    })[]>;
    upsertSection(pageKey: string, key: string, blocks: object, sortOrder?: number): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        key: string;
        sortOrder: number;
        pageId: string;
        blocks: import("@prisma/client/runtime/library").JsonValue;
    }>;
    milestones(lang?: string): Promise<{
        id: string;
        yearLabel: string;
        title: string;
        body: string;
        imageUrl: string | null;
        sortOrder: number;
        titleJson: import("@prisma/client/runtime/library").JsonValue;
        bodyJson: import("@prisma/client/runtime/library").JsonValue;
    }[]>;
    upsertMilestone(data: {
        id?: string;
        yearLabel: string;
        title: object;
        body: object;
        imageUrl?: string;
        sortOrder?: number;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: import("@prisma/client/runtime/library").JsonValue;
        sortOrder: number;
        body: import("@prisma/client/runtime/library").JsonValue;
        yearLabel: string;
        imageUrl: string | null;
    }>;
    deleteMilestone(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: import("@prisma/client/runtime/library").JsonValue;
        sortOrder: number;
        body: import("@prisma/client/runtime/library").JsonValue;
        yearLabel: string;
        imageUrl: string | null;
    }>;
    innovations(lang?: string): Promise<{
        id: string;
        slug: string;
        title: string;
        body: string;
        coverUrl: string | null;
        sortOrder: number;
        titleJson: import("@prisma/client/runtime/library").JsonValue;
        bodyJson: import("@prisma/client/runtime/library").JsonValue;
    }[]>;
    upsertInnovation(data: {
        id?: string;
        slug: string;
        title: object;
        body: object;
        coverUrl?: string;
        sortOrder?: number;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        slug: string;
        title: import("@prisma/client/runtime/library").JsonValue;
        sortOrder: number;
        body: import("@prisma/client/runtime/library").JsonValue;
        coverUrl: string | null;
    }>;
    deleteInnovation(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        slug: string;
        title: import("@prisma/client/runtime/library").JsonValue;
        sortOrder: number;
        body: import("@prisma/client/runtime/library").JsonValue;
        coverUrl: string | null;
    }>;
    updatePillar(key: string, data: {
        name?: object;
        description?: object;
        progressPercent?: number;
    }): Promise<{
        name: import("@prisma/client/runtime/library").JsonValue;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        description: import("@prisma/client/runtime/library").JsonValue;
        key: string;
        sortOrder: number;
    }>;
    pillars(lang?: string): Promise<{
        id: string;
        key: string;
        name: string;
        description: string;
        progressPercent: number;
        nameJson: import("@prisma/client/runtime/library").JsonValue;
        descriptionJson: import("@prisma/client/runtime/library").JsonValue;
    }[]>;
}
