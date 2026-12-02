import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { EventsService } from './events.service';
import { ok } from '../../common/utils/envelope';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('events')
@Controller('events')
export class EventsController {
  constructor(private readonly service: EventsService) {}
  @Public() @Get() async list(@Query('lang') lang?: string) { return ok(await this.service.list(lang || 'mr')); }
  @Public() @Post(':id/register') async register(@Param('id') id: string, @Body() body: { name: string; mobile: string; email?: string }) {
    return ok(await this.service.register(id, body));
  }
}
