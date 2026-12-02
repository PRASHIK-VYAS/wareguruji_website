import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Request } from 'express';
import { EnvService } from '../../config/env.service';
import { PrismaService } from '../../infra/database/prisma.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(env: EnvService, private readonly prisma: PrismaService) {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        (req: Request) => req?.cookies?.access_token || null,
        ExtractJwt.fromAuthHeaderAsBearerToken(),
      ]),
      secretOrKey: env.jwtSecret,
    });
  }

  async validate(payload: { sub: string; mobile: string }) {
    const roles = await this.prisma.userRole.findMany({ where: { userId: payload.sub } });
    return {
      userId: payload.sub,
      mobile: payload.mobile,
      roles: roles.map((r) => ({
        role: r.role,
        schoolId: r.schoolId ?? undefined,
        districtId: r.districtId ?? undefined,
        companyId: r.companyId ?? undefined,
      })),
    };
  }
}
