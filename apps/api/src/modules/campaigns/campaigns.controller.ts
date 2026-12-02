import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CampaignsService } from './campaigns.service';
import { ok } from '../../common/utils/envelope';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('campaigns')
@Controller('campaigns')
export class CampaignsController {
  constructor(private readonly service: CampaignsService) {}
  @Public() @Get() async list(@Query('lang') lang?: string) { return ok(await this.service.list(lang || 'mr')); }
  @Public() @Get(':slug') async one(@Param('slug') slug: string, @Query('lang') lang?: string) { return ok(await this.service.bySlug(slug, lang || 'mr')); }
}
