import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags } from '@nestjs/swagger';
import { StatsService } from './stats.service';
import { ok } from '../../common/utils/envelope';
import { Public } from '../../common/decorators/public.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Role } from '@wareguruji/shared';

@ApiTags('stats')
@Controller()
export class StatsController {
  constructor(private readonly service: StatsService) {}

  @Public()
  @Get('stats/public')
  async publicStats() {
    return ok(await this.service.publicStats());
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.DISTRICT_COORDINATOR, Role.CONTENT_EDITOR)
  @Get('admin/stats')
  async adminStats() {
    return ok(await this.service.adminStats());
  }
}
