import { OnModuleDestroy } from '@nestjs/common';
import Redis from 'ioredis';
import { EnvService } from '../../config/env.service';
export declare class RedisService implements OnModuleDestroy {
    readonly client: Redis;
    constructor(env: EnvService);
    onModuleDestroy(): Promise<void>;
    get(key: string): Promise<string | null>;
    set(key: string, value: string, ttlSeconds?: number): Promise<"OK">;
    del(key: string): Promise<number>;
}
