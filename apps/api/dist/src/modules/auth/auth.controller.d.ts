import { Response, Request } from 'express';
import { AuthService } from './auth.service';
import { EnvService } from '../../config/env.service';
export declare class AuthController {
    private readonly auth;
    private readonly env;
    constructor(auth: AuthService, env: EnvService);
    private setCookies;
    requestOtp(body: {
        mobile: string;
        purpose?: string;
    }): Promise<{
        data: {
            devCode?: string | undefined;
            sent: boolean;
            expiresIn: number;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    verifyOtp(body: {
        mobile: string;
        code: string;
        purpose?: string;
    }, res: Response): Promise<{
        data: {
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
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    passwordLogin(body: unknown, res: Response): Promise<{
        data: {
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
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    signup(body: unknown, res: Response): Promise<{
        data: {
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
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    refresh(req: Request, res: Response): Promise<{
        data: {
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
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    logout(user: {
        userId: string;
    }, res: Response): Promise<{
        data: {
            ok: boolean;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    me(user: {
        userId: string;
    }): Promise<{
        data: {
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
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    sso(user: {
        userId: string;
    }): Promise<{
        data: {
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
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
}
