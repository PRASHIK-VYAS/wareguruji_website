import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags } from '@nestjs/swagger';
import { LevelsService } from './levels.service';
import { ok } from '../../common/utils/envelope';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Role } from '@wareguruji/shared';

@ApiTags('levels')
@Controller()
export class LevelsController {
  constructor(private readonly service: LevelsService) {}

  @UseGuards(AuthGuard('jwt'))
  @Get('me/journey')
  async journey(@CurrentUser() user: { userId: string }, @Query('lang') lang?: string) {
    return ok(await this.service.journey(user.userId, lang || 'mr'));
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('levels/:n')
  async level(
    @CurrentUser() user: { userId: string },
    @Param('n') n: string,
    @Query('lang') lang?: string,
  ) {
    return ok(await this.service.levelDetail(user.userId, parseInt(n, 10), lang || 'mr'));
  }

  @UseGuards(AuthGuard('jwt'))
  @Post('tasks/:id/complete')
  async complete(
    @CurrentUser() user: { userId: string },
    @Param('id') id: string,
    @Body() body: { payload?: unknown },
  ) {
    return ok(await this.service.completeTask(user.userId, id, body?.payload));
  }

  @UseGuards(AuthGuard('jwt'))
  @Post('levels/:n/submit')
  async submit(
    @CurrentUser() user: { userId: string },
    @Param('n') n: string,
    @Body() body: { answers: unknown; uploadKeys?: string[] },
  ) {
    return ok(
      await this.service.submitLevel(user.userId, parseInt(n, 10), body.answers, body.uploadKeys),
    );
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.DISTRICT_COORDINATOR)
  @Get('admin/reviews')
  async queue() {
    return ok(await this.service.reviewQueue());
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.DISTRICT_COORDINATOR)
  @Post('admin/reviews/:id/decision')
  async decide(
    @CurrentUser() user: { userId: string },
    @Param('id') id: string,
    @Body() body: { decision: 'APPROVED' | 'SENT_BACK'; comment?: string },
  ) {
    return ok(await this.service.decide(user.userId, id, body.decision, body.comment));
  }
}
