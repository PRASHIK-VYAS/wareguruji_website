import { PrismaService } from '../../infra/database/prisma.service';
export declare class CampaignsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    list(lang?: string): Promise<{
        slug: string;
        title: string;
        goal: string;
        progress: number;
        target: number;
        coverUrl: string | null;
        isSample: boolean;
    }[]>;
    bySlug(slug: string, lang?: string): Promise<{
        title: string;
        goal: string;
        id: string;
        districtId: string | null;
        createdAt: Date;
        updatedAt: Date;
        slug: string;
        progress: number;
        isSample: boolean;
        coverUrl: string | null;
        target: number;
        schoolIds: string[];
    }>;
}
