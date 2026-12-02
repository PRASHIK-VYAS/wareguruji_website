import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Role } from '@prisma/client';
import * as bcrypt from 'bcryptjs';
import { createHash, randomInt } from 'crypto';
import {
  DEV_OTP_CODE,
  OTP_MAX_ATTEMPTS,
  OTP_RESEND_COOLDOWN_SECONDS,
  OTP_TTL_SECONDS,
  PasswordLoginSchema,
  SignupSchema,
} from '@wareguruji/shared';
import { PrismaService } from '../../infra/database/prisma.service';
import { RedisService } from '../../infra/cache/redis.service';
import { SmsService } from '../../infra/providers/sms/sms.service';
import { EnvService } from '../../config/env.service';

const ROLE_GROUPS: Record<string, Role[]> = {
  ADMIN: [Role.SUPER_ADMIN, Role.DISTRICT_COORDINATOR, Role.CONTENT_EDITOR],
  SCHOOL: [Role.SCHOOL_PRINCIPAL, Role.SCHOOL_TEACHER],
  COMPANY: [Role.COMPANY_USER],
  VISITOR: [Role.VISITOR, Role.STUDENT],
};

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
    private readonly sms: SmsService,
    private readonly jwt: JwtService,
    private readonly env: EnvService,
  ) {}

  private hash(value: string) {
    return createHash('sha256').update(value).digest('hex');
  }

  private async issueTokens(user: {
    id: string;
    mobile: string;
    name: string | null;
    preferredLang: string;
  }) {
    const roles = await this.prisma.userRole.findMany({ where: { userId: user.id } });
    const accessToken = await this.jwt.signAsync(
      { sub: user.id, mobile: user.mobile },
      { expiresIn: '15m' },
    );
    const refreshRaw = `${user.id}.${Date.now()}.${randomInt(1e9)}`;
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

  async requestOtp(mobile: string, purpose: string) {
    const cooldownKey = `otp:cooldown:${mobile}`;
    const cool = await this.redis.get(cooldownKey);
    if (cool) {
      throw new BadRequestException('Please wait before requesting another OTP');
    }

    const code = this.env.isDev ? DEV_OTP_CODE : String(randomInt(100000, 999999));
    const codeHash = this.hash(code);
    const expiresAt = new Date(Date.now() + OTP_TTL_SECONDS * 1000);

    await this.prisma.otpRequest.create({
      data: { mobile, codeHash, purpose, expiresAt },
    });
    await this.redis.set(`otp:code:${mobile}:${purpose}`, codeHash, OTP_TTL_SECONDS);
    await this.redis.set(cooldownKey, '1', OTP_RESEND_COOLDOWN_SECONDS);
    await this.sms.sendOtp(mobile, code);

    return {
      sent: true,
      expiresIn: OTP_TTL_SECONDS,
      ...(this.env.isDev ? { devCode: code } : {}),
    };
  }

  async verifyOtp(mobile: string, code: string, purpose: string) {
    const key = `otp:code:${mobile}:${purpose}`;
    const stored = await this.redis.get(key);
    const attemptsKey = `otp:attempts:${mobile}:${purpose}`;
    const attempts = parseInt((await this.redis.get(attemptsKey)) || '0', 10);
    if (attempts >= OTP_MAX_ATTEMPTS) {
      throw new UnauthorizedException('Too many OTP attempts');
    }

    const incoming = this.hash(code);
    const valid =
      (stored && stored === incoming) ||
      (this.env.isDev && code === DEV_OTP_CODE);

    if (!valid) {
      await this.redis.set(attemptsKey, String(attempts + 1), OTP_TTL_SECONDS);
      throw new UnauthorizedException('Invalid OTP');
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

  async passwordLogin(raw: unknown) {
    const input = PasswordLoginSchema.parse(raw);
    const user = await this.prisma.user.findUnique({
      where: { mobile: input.mobile },
      include: { roles: true },
    });
    if (!user?.passwordHash) {
      throw new UnauthorizedException('Invalid mobile or password');
    }
    const okPass = await bcrypt.compare(input.password, user.passwordHash);
    if (!okPass) throw new UnauthorizedException('Invalid mobile or password');

    const allowed = ROLE_GROUPS[input.roleGroup] || [];
    const hasRole =
      input.roleGroup === 'VISITOR'
        ? true
        : user.roles.some((r) => allowed.includes(r.role));
    if (!hasRole) {
      throw new UnauthorizedException(`No ${input.roleGroup.toLowerCase()} role on this account`);
    }

    return this.issueTokens(user);
  }

  async signup(raw: unknown) {
    const input = SignupSchema.parse(raw);
    const existing = await this.prisma.user.findUnique({ where: { mobile: input.mobile } });
    if (existing) throw new BadRequestException('Mobile already registered — please login');

    const passwordHash = await bcrypt.hash(input.password, 10);
    const roleMap: Record<string, Role> = {
      SCHOOL: Role.SCHOOL_PRINCIPAL,
      COMPANY: Role.COMPANY_USER,
      VISITOR: Role.VISITOR,
    };
    const role = roleMap[input.roleGroup] || Role.VISITOR;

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

  async refresh(refreshToken: string) {
    const tokens = await this.prisma.refreshToken.findMany({
      where: { revokedAt: null, expiresAt: { gt: new Date() } },
      include: { user: true },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
    let matched = null as (typeof tokens)[number] | null;
    for (const t of tokens) {
      if (await bcrypt.compare(refreshToken, t.tokenHash)) {
        matched = t;
        break;
      }
    }
    if (!matched) throw new UnauthorizedException('Invalid refresh token');

    await this.prisma.refreshToken.update({
      where: { id: matched.id },
      data: { revokedAt: new Date() },
    });

    return this.issueTokens(matched.user);
  }

  async logout(userId: string) {
    await this.prisma.refreshToken.updateMany({
      where: { userId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
    return { ok: true };
  }

  async me(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { roles: true },
    });
    if (!user) throw new UnauthorizedException();
    const { passwordHash: _, ...safe } = user;
    return safe;
  }
}
