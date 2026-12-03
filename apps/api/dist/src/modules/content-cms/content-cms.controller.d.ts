import { ContentCmsService } from './content-cms.service';
export declare class ContentCmsController {
    private readonly service;
    constructor(service: ContentCmsService);
    get(pageKey: string): Promise<{
        data: {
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
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    milestones(lang?: string): Promise<{
        data: {
            id: string;
            yearLabel: string;
            title: string;
            body: string;
            imageUrl: string | null;
            sortOrder: number;
            titleJson: import("@prisma/client/runtime/library").JsonValue;
            bodyJson: import("@prisma/client/runtime/library").JsonValue;
        }[];
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    innovations(lang?: string): Promise<{
        data: {
            id: string;
            slug: string;
            title: string;
            body: string;
            coverUrl: string | null;
            sortOrder: number;
            titleJson: import("@prisma/client/runtime/library").JsonValue;
            bodyJson: import("@prisma/client/runtime/library").JsonValue;
        }[];
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    pillars(lang?: string): Promise<{
        data: {
            id: string;
            key: string;
            name: string;
            description: string;
            progressPercent: number;
            nameJson: import("@prisma/client/runtime/library").JsonValue;
            descriptionJson: import("@prisma/client/runtime/library").JsonValue;
        }[];
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    listPages(): Promise<{
        data: ({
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
        })[];
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    put(pageKey: string, sectionKey: string, body: {
        blocks: object;
        sortOrder?: number;
    }): Promise<{
        data: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            key: string;
            sortOrder: number;
            pageId: string;
            blocks: import("@prisma/client/runtime/library").JsonValue;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    saveMilestone(body: any): Promise<{
        data: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: import("@prisma/client/runtime/library").JsonValue;
            sortOrder: number;
            body: import("@prisma/client/runtime/library").JsonValue;
            yearLabel: string;
            imageUrl: string | null;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    delMilestone(id: string): Promise<{
        data: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: import("@prisma/client/runtime/library").JsonValue;
            sortOrder: number;
            body: import("@prisma/client/runtime/library").JsonValue;
            yearLabel: string;
            imageUrl: string | null;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    saveInnovation(body: any): Promise<{
        data: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            slug: string;
            title: import("@prisma/client/runtime/library").JsonValue;
            sortOrder: number;
            body: import("@prisma/client/runtime/library").JsonValue;
            coverUrl: string | null;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    delInnovation(id: string): Promise<{
        data: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            slug: string;
            title: import("@prisma/client/runtime/library").JsonValue;
            sortOrder: number;
            body: import("@prisma/client/runtime/library").JsonValue;
            coverUrl: string | null;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    pillar(key: string, body: any): Promise<{
        data: {
            name: import("@prisma/client/runtime/library").JsonValue;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            description: import("@prisma/client/runtime/library").JsonValue;
            key: string;
            sortOrder: number;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
}
