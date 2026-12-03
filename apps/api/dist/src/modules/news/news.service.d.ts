import { PrismaService } from '../../infra/database/prisma.service';
export declare class NewsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    list(lang?: string): Promise<{
        id: string;
        slug: string;
        title: string;
        excerpt: string;
        coverUrl: string | null;
        publishedAt: Date | null;
        isDemo: boolean;
    }[]>;
    bySlug(slug: string, lang?: string): Promise<{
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
    }>;
    adminList(): Promise<{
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
    }[]>;
    upsert(data: {
        id?: string;
        slug?: string;
        title: object;
        excerpt: object;
        body: object;
        coverUrl?: string;
        published?: boolean;
    }): Promise<{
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
    }>;
    softDelete(id: string): Promise<{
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
    }>;
}
