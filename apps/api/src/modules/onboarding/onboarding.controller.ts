import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { OnboardingService } from './onboarding.service';
import { ok } from '../../common/utils/envelope';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('onboarding')
@Controller('onboarding')
export class OnboardingController {
  constructor(private readonly service: OnboardingService) {}

  @Public()
  @Post('schools')
  async join(@Body() body: unknown) {
    return ok(await this.service.joinSchool(body));
  }

  @Public()
  @Get('whatsapp-group')
  async wa(@Query('districtId') districtId: string) {
    return ok(await this.service.resolveWhatsapp(districtId));
  }
}
