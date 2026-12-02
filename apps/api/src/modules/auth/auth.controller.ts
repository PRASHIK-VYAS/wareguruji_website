import { Body, Controller, Get, Post, Req, Res, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags } from '@nestjs/swagger';
import { Response, Request } from 'express';
import { AuthService } from './auth.service';
import { ok } from '../../common/utils/envelope';
import { Public } from '../../common/decorators/public.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { EnvService } from '../../config/env.service';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly auth: AuthService,
    private readonly env: EnvService,
  ) {}

  private setCookies(res: Response, accessToken: string, refreshToken: string) {
    const common = {
      httpOnly: true,
      secure: !this.env.isDev,
      sameSite: 'lax' as const,
      domain: this.env.cookieDomain === 'localhost' ? undefined : this.env.cookieDomain,
      path: '/',
    };
    res.cookie('access_token', accessToken, { ...common, maxAge: 15 * 60 * 1000 });
    res.cookie('refresh_token', refreshToken, {
      ...common,
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });
  }

  @Public()
  @Post('otp/request')
  async requestOtp(@Body() body: { mobile: string; purpose?: string }) {
    return ok(await this.auth.requestOtp(body.mobile, body.purpose || 'LOGIN'));
  }

  @Public()
  @Post('otp/verify')
  async verifyOtp(
    @Body() body: { mobile: string; code: string; purpose?: string },
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.auth.verifyOtp(body.mobile, body.code, body.purpose || 'LOGIN');
    this.setCookies(res, result.accessToken, result.refreshToken);
    return ok({ user: result.user });
  }

  @Public()
  @Post('password/login')
  async passwordLogin(@Body() body: unknown, @Res({ passthrough: true }) res: Response) {
    const result = await this.auth.passwordLogin(body);
    this.setCookies(res, result.accessToken, result.refreshToken);
    return ok({ user: result.user });
  }

  @Public()
  @Post('signup')
  async signup(@Body() body: unknown, @Res({ passthrough: true }) res: Response) {
    const result = await this.auth.signup(body);
    this.setCookies(res, result.accessToken, result.refreshToken);
    return ok({ user: result.user });
  }

  @Public()
  @Post('refresh')
  async refresh(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const token = req.cookies?.refresh_token;
    const result = await this.auth.refresh(token);
    this.setCookies(res, result.accessToken, result.refreshToken);
    return ok({ user: result.user });
  }

  @UseGuards(AuthGuard('jwt'))
  @Post('logout')
  async logout(@CurrentUser() user: { userId: string }, @Res({ passthrough: true }) res: Response) {
    await this.auth.logout(user.userId);
    res.clearCookie('access_token');
    res.clearCookie('refresh_token');
    return ok({ ok: true });
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('me')
  async me(@CurrentUser() user: { userId: string }) {
    return ok(await this.auth.me(user.userId));
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('sso/session')
  async sso(@CurrentUser() user: { userId: string }) {
    return ok(await this.auth.me(user.userId));
  }
}
