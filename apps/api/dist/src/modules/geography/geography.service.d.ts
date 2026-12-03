import { PrismaService } from '../../infra/database/prisma.service';
export declare class GeographyService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    districts(lang?: string): Promise<{
        id: string;
        code: string;
        name: string;
        talukas: {
            id: string;
            code: string;
            name: string;
        }[];
    }[]>;
}
