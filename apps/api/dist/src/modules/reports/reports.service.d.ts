import { PrismaService } from '../../infra/database/prisma.service';
export declare class ReportsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    csrProjectPdf(projectId: string): Promise<Buffer>;
    exportSchoolsXlsx(): Promise<Buffer>;
}
