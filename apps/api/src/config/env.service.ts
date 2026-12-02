import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

const REQUIRED = ['DATABASE_URL', 'JWT_SECRET', 'JWT_REFRESH_SECRET'] as const;

@Injectable()
export class EnvService implements OnModuleInit {
  constructor(private readonly config: ConfigService) {}

  onModuleInit() {
    const missing = REQUIRED.filter((k) => !this.config.get<string>(k) && !process.env[k]);
    if (missing.length) {
      throw new Error(`Missing required env: ${missing.join(', ')}`);
    }
  }

  get port() {
    return this.config.get<number>('port') ?? 4000;
  }
  get corsOrigins() {
    return this.config.get<string[]>('corsOrigins') ?? ['http://localhost:3000'];
  }
  get cookieDomain() {
    return this.config.get<string>('cookieDomain') ?? 'localhost';
  }
  get isDev() {
    return (this.config.get<string>('nodeEnv') ?? 'development') === 'development';
  }
  get jwtSecret() {
    return this.config.get<string>('jwtSecret') || process.env.JWT_SECRET!;
  }
  get jwtRefreshSecret() {
    return this.config.get<string>('jwtRefreshSecret') || process.env.JWT_REFRESH_SECRET!;
  }
  get redisUrl() {
    return this.config.get<string>('redisUrl') || process.env.REDIS_URL || 'redis://localhost:6379';
  }
  get s3() {
    return this.config.get('s3') as {
      endpoint?: string;
      bucket: string;
      accessKey?: string;
      secretKey?: string;
      region: string;
      publicUrl?: string;
    };
  }
}
