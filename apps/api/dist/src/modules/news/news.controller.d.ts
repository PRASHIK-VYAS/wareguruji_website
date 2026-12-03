import { NewsService } from './news.service';
export declare class NewsController {
    private readonly service;
    constructor(service: NewsService);
    list(lang?: string): Promise<{
        data: {
            id: string;
            slug: string;
            title: string;
            excerpt: string;
            coverUrl: string | null;
            publishedAt: Date | null;
            isDemo: boolean;
        }[];
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    one(slug: string, lang?: string): Promise<{
        data: {
            id: string;
            slug: string;
            title: string;
            excerpt: string;
            body: string;
            coverUrl: string | null;
            publishedAt: Date | null;
            titleJson: import("@prisma/client/runtime/library").JsonValue;
            excerptJson: import("@prisma/client/runtime/library").JsonValue;
            bodyJson: import("@prisma/client/runtime/library").JsonValue;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    adminList(): Promise<{
        data: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            slug: string;
            isDemo: boolean;
            title: import("@prisma/client/runtime/library").JsonValue;
            body: import("@prisma/client/runtime/library").JsonValue;
            excerpt: import("@prisma/client/runtime/library").JsonValue;
            coverUrl: string | null;
            publishedAt: Date | null;
        }[];
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    upsert(body: any): Promise<{
        data: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            slug: string;
            isDemo: boolean;
            title: import("@prisma/client/runtime/library").JsonValue;
            body: import("@prisma/client/runtime/library").JsonValue;
            excerpt: import("@prisma/client/runtime/library").JsonValue;
            coverUrl: string | null;
            publishedAt: Date | null;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    remove(id: string): Promise<{
        data: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            slug: string;
            isDemo: boolean;
            title: import("@prisma/client/runtime/library").JsonValue;
            body: import("@prisma/client/runtime/library").JsonValue;
            excerpt: import("@prisma/client/runtime/library").JsonValue;
            coverUrl: string | null;
            publishedAt: Date | null;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
}
