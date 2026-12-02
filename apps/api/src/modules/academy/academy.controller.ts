import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AcademyService } from './academy.service';
import { ok } from '../../common/utils/envelope';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('academy')
@Controller('academy')
export class AcademyController {
  constructor(private readonly service: AcademyService) {}
  @Public() @Get('courses') async courses(@Query('lang') lang?: string) { return ok(await this.service.courses(lang || 'mr')); }
  @Public() @Get('courses/:slug') async course(@Param('slug') slug: string, @Query('lang') lang?: string) { return ok(await this.service.course(slug, lang || 'mr')); }
  @Public() @Get('sessions') async sessions(@Query('lang') lang?: string) { return ok(await this.service.sessions(lang || 'mr')); }
  @Public() @Post('sessions/:id/register') async register(@Param('id') id: string, @Body() body: { name: string; mobile: string }) {
    return ok(await this.service.registerSession(id, body));
  }
}
