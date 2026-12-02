import { Controller, Get, Headers, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { GeographyService } from './geography.service';
import { ok } from '../../common/utils/envelope';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('geography')
@Controller('geography')
export class GeographyController {
  constructor(private readonly service: GeographyService) {}

  @Public()
  @Get('districts')
  async districts(
    @Headers('accept-language') acceptLang?: string,
    @Query('lang') lang?: string,
  ) {
    const locale = (lang || acceptLang || 'mr').slice(0, 2);
    return ok(await this.service.districts(locale));
  }
}
