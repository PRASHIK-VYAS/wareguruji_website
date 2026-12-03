import { OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
export declare class EnvService implements OnModuleInit {
    private readonly config;
    constructor(config: ConfigService);
    onModuleInit(): void;
    get port(): number;
    get corsOrigins(): string[];
    get cookieDomain(): string;
    get isDev(): boolean;
    get jwtSecret(): string;
    get jwtRefreshSecret(): string;
    get redisUrl(): string;
    get s3(): {
        endpoint?: string;
        bucket: string;
        accessKey?: string;
        secretKey?: string;
        region: string;
        publicUrl?: string;
    };
}
