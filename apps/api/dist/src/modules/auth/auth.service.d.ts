import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../infra/database/prisma.service';
import { RedisService } from '../../infra/cache/redis.service';
import { SmsService } from '../../infra/providers/sms/sms.service';
import { EnvService } from '../../config/env.service';
export declare class AuthService {
    private readonly prisma;
    private readonly redis;
    private readonly sms;
    private readonly jwt;
    private readonly env;
    constructor(prisma: PrismaService, redis: RedisService, sms: SmsService, jwt: JwtService, env: EnvService);
    private hash;
    private issueTokens;
    requestOtp(mobile: string, purpose: string): Promise<{
        devCode?: string | undefined;
        sent: boolean;
        expiresIn: number;
    }>;
    verifyOtp(mobile: string, code: string, purpose: string): Promise<{
        user: {
            id: string;
            mobile: string;
            name: string | null;
            preferredLang: string;
            roles: {
                role: import("@prisma/client").$Enums.Role;
                schoolId: string | null;
                districtId: string | null;
                companyId: string | null;
            }[];
        };
        accessToken: string;
        refreshToken: string;
    }>;
    passwordLogin(raw: unknown): Promise<{
        user: {
            id: string;
            mobile: string;
            name: string | null;
            preferredLang: string;
            roles: {
                role: import("@prisma/client").$Enums.Role;
                schoolId: string | null;
                districtId: string | null;
                companyId: string | null;
            }[];
        };
        accessToken: string;
        refreshToken: string;
    }>;
    signup(raw: unknown): Promise<{
        user: {
            id: string;
            mobile: string;
            name: string | null;
            preferredLang: string;
            roles: {
                role: import("@prisma/client").$Enums.Role;
                schoolId: string | null;
                districtId: string | null;
                companyId: string | null;
            }[];
        };
        accessToken: string;
        refreshToken: string;
    }>;
    refresh(refreshToken: string): Promise<{
        user: {
            id: string;
            mobile: string;
            name: string | null;
            preferredLang: string;
            roles: {
                role: import("@prisma/client").$Enums.Role;
                schoolId: string | null;
                districtId: string | null;
                companyId: string | null;
            }[];
        };
        accessToken: string;
        refreshToken: string;
    }>;
    logout(userId: string): Promise<{
        ok: boolean;
    }>;
    me(userId: string): Promise<{
        roles: {
            role: import("@prisma/client").$Enums.Role;
            id: string;
            userId: string;
            schoolId: string | null;
            districtId: string | null;
            companyId: string | null;
            createdAt: Date;
            updatedAt: Date;
        }[];
        mobile: string;
        name: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        email: string | null;
        preferredLang: string;
        isActive: boolean;
        email2faEnabled: boolean;
        deletedAt: Date | null;
    }>;
}
