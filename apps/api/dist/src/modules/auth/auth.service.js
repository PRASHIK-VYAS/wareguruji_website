"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcryptjs"));
const crypto_1 = require("crypto");
const shared_1 = require("@wareguruji/shared");
const prisma_service_1 = require("../../infra/database/prisma.service");
const redis_service_1 = require("../../infra/cache/redis.service");
const sms_service_1 = require("../../infra/providers/sms/sms.service");
const env_service_1 = require("../../config/env.service");
const ROLE_GROUPS = {
    ADMIN: [client_1.Role.SUPER_ADMIN, client_1.Role.DISTRICT_COORDINATOR, client_1.Role.CONTENT_EDITOR],
    SCHOOL: [client_1.Role.SCHOOL_PRINCIPAL, client_1.Role.SCHOOL_TEACHER],
    COMPANY: [client_1.Role.COMPANY_USER],
    VISITOR: [client_1.Role.VISITOR, client_1.Role.STUDENT],
};
let AuthService = class AuthService {
    prisma;
    redis;
    sms;
    jwt;
    env;
    constructor(prisma, redis, sms, jwt, env) {
        this.prisma = prisma;
        this.redis = redis;
        this.sms = sms;
        this.jwt = jwt;
        this.env = env;
    }
    hash(value) {
        return (0, crypto_1.createHash)('sha256').update(value).digest('hex');
    }
    async issueTokens(user) {
        const roles = await this.prisma.userRole.findMany({ where: { userId: user.id } });
        const accessToken = await this.jwt.signAsync({ sub: user.id, mobile: user.mobile }, { expiresIn: '15m' });
        const refreshRaw = `${user.id}.${Date.now()}.${(0, crypto_1.randomInt)(1e9)}`;
        const refreshHash = await bcrypt.hash(refreshRaw, 10);
        const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
        await this.prisma.refreshToken.create({
            data: { userId: user.id, tokenHash: refreshHash, expiresAt },
        });
        await this.prisma.session.create({
            data: { userId: user.id, expiresAt },
        });
        return {
            user: {
                id: user.id,
                mobile: user.mobile,
                name: user.name,
                preferredLang: user.preferredLang,
                roles: roles.map((r) => ({
                    role: r.role,
                    schoolId: r.schoolId,
                    districtId: r.districtId,
                    companyId: r.companyId,
                })),
            },
            accessToken,
            refreshToken: refreshRaw,
        };
    }
    async requestOtp(mobile, purpose) {
        const cooldownKey = `otp:cooldown:${mobile}`;
        const cool = await this.redis.get(cooldownKey);
        if (cool) {
            throw new common_1.BadRequestException('Please wait before requesting another OTP');
        }
        const code = this.env.isDev ? shared_1.DEV_OTP_CODE : String((0, crypto_1.randomInt)(100000, 999999));
        const codeHash = this.hash(code);
        const expiresAt = new Date(Date.now() + shared_1.OTP_TTL_SECONDS * 1000);
        await this.prisma.otpRequest.create({
            data: { mobile, codeHash, purpose, expiresAt },
        });
        await this.redis.set(`otp:code:${mobile}:${purpose}`, codeHash, shared_1.OTP_TTL_SECONDS);
        await this.redis.set(cooldownKey, '1', shared_1.OTP_RESEND_COOLDOWN_SECONDS);
        await this.sms.sendOtp(mobile, code);
        return {
            sent: true,
            expiresIn: shared_1.OTP_TTL_SECONDS,
            ...(this.env.isDev ? { devCode: code } : {}),
        };
    }
    async verifyOtp(mobile, code, purpose) {
        const key = `otp:code:${mobile}:${purpose}`;
        const stored = await this.redis.get(key);
        const attemptsKey = `otp:attempts:${mobile}:${purpose}`;
        const attempts = parseInt((await this.redis.get(attemptsKey)) || '0', 10);
        if (attempts >= shared_1.OTP_MAX_ATTEMPTS) {
            throw new common_1.UnauthorizedException('Too many OTP attempts');
        }
        const incoming = this.hash(code);
        const valid = (stored && stored === incoming) ||
            (this.env.isDev && code === shared_1.DEV_OTP_CODE);
        if (!valid) {
            await this.redis.set(attemptsKey, String(attempts + 1), shared_1.OTP_TTL_SECONDS);
            throw new common_1.UnauthorizedException('Invalid OTP');
        }
        await this.redis.del(key);
        await this.redis.del(attemptsKey);
        let user = await this.prisma.user.findUnique({ where: { mobile } });
        if (!user) {
            user = await this.prisma.user.create({
                data: { mobile, name: `User ${mobile.slice(-4)}` },
            });
        }
        return this.issueTokens(user);
    }
    async passwordLogin(raw) {
        const input = shared_1.PasswordLoginSchema.parse(raw);
        const user = await this.prisma.user.findUnique({
            where: { mobile: input.mobile },
            include: { roles: true },
        });
        if (!user?.passwordHash) {
            throw new common_1.UnauthorizedException('Invalid mobile or password');
        }
        const okPass = await bcrypt.compare(input.password, user.passwordHash);
        if (!okPass)
            throw new common_1.UnauthorizedException('Invalid mobile or password');
        const allowed = ROLE_GROUPS[input.roleGroup] || [];
        const hasRole = input.roleGroup === 'VISITOR'
            ? true
            : user.roles.some((r) => allowed.includes(r.role));
        if (!hasRole) {
            throw new common_1.UnauthorizedException(`No ${input.roleGroup.toLowerCase()} role on this account`);
        }
        return this.issueTokens(user);
    }
    async signup(raw) {
        const input = shared_1.SignupSchema.parse(raw);
        const existing = await this.prisma.user.findUnique({ where: { mobile: input.mobile } });
        if (existing)
            throw new common_1.BadRequestException('Mobile already registered — please login');
        const passwordHash = await bcrypt.hash(input.password, 10);
        const roleMap = {
            SCHOOL: client_1.Role.SCHOOL_PRINCIPAL,
            COMPANY: client_1.Role.COMPANY_USER,
            VISITOR: client_1.Role.VISITOR,
        };
        const role = roleMap[input.roleGroup] || client_1.Role.VISITOR;
        const user = await this.prisma.user.create({
            data: {
                mobile: input.mobile,
                name: input.name,
                email: input.email || null,
                passwordHash,
                roles: { create: { role } },
            },
        });
        return this.issueTokens(user);
    }
    async refresh(refreshToken) {
        const tokens = await this.prisma.refreshToken.findMany({
            where: { revokedAt: null, expiresAt: { gt: new Date() } },
            include: { user: true },
            orderBy: { createdAt: 'desc' },
            take: 50,
        });
        let matched = null;
        for (const t of tokens) {
            if (await bcrypt.compare(refreshToken, t.tokenHash)) {
                matched = t;
                break;
            }
        }
        if (!matched)
            throw new common_1.UnauthorizedException('Invalid refresh token');
        await this.prisma.refreshToken.update({
            where: { id: matched.id },
            data: { revokedAt: new Date() },
        });
        return this.issueTokens(matched.user);
    }
    async logout(userId) {
        await this.prisma.refreshToken.updateMany({
            where: { userId, revokedAt: null },
            data: { revokedAt: new Date() },
        });
        return { ok: true };
    }
    async me(userId) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            include: { roles: true },
        });
        if (!user)
            throw new common_1.UnauthorizedException();
        const { passwordHash: _, ...safe } = user;
        return safe;
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        redis_service_1.RedisService,
        sms_service_1.SmsService,
        jwt_1.JwtService,
        env_service_1.EnvService])
], AuthService);
//# sourceMappingURL=auth.service.js.map