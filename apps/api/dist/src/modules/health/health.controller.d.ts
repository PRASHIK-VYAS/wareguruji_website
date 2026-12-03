import { PrismaService } from '../../infra/database/prisma.service';
import { RedisService } from '../../infra/cache/redis.service';
export declare class HealthController {
    private readonly prisma;
    private readonly redis;
    constructor(prisma: PrismaService, redis: RedisService);
    live(): {
        data: {
            status: string;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    };
    ready(): Promise<{
        data: {
            status: string;
            db: boolean;
            redis: boolean;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
}
