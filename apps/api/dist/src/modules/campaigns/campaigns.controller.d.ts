import { CampaignsService } from './campaigns.service';
export declare class CampaignsController {
    private readonly service;
    constructor(service: CampaignsService);
    list(lang?: string): Promise<{
        data: {
            slug: string;
            title: string;
            goal: string;
            progress: number;
            target: number;
            coverUrl: string | null;
            isSample: boolean;
        }[];
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    one(slug: string, lang?: string): Promise<{
        data: {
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
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
}
