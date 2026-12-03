import { Strategy } from 'passport-jwt';
import { EnvService } from '../../config/env.service';
import { PrismaService } from '../../infra/database/prisma.service';
declare const JwtStrategy_base: new (...args: any[]) => Strategy;
export declare class JwtStrategy extends JwtStrategy_base {
    private readonly prisma;
    constructor(env: EnvService, prisma: PrismaService);
    validate(payload: {
        sub: string;
        mobile: string;
    }): Promise<{
        userId: string;
        mobile: string;
        roles: {
            role: import("@prisma/client").$Enums.Role;
            schoolId: string | undefined;
            districtId: string | undefined;
            companyId: string | undefined;
        }[];
    }>;
}
export {};
