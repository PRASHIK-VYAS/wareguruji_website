import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags } from '@nestjs/swagger';
import { AssessmentRound } from '@prisma/client';
import { AssessmentsService } from './assessments.service';
import { ok } from '../../common/utils/envelope';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Role } from '@wareguruji/shared';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('assessments')
@Controller()
export class AssessmentsController {
  constructor(private readonly service: AssessmentsService) {}

  @Public()
  @Get('assessments/questions')
  async questions(@Query('lang') lang?: string) {
    return ok(await this.service.questions(lang || 'mr'));
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('me/assessments')
  async mine(@CurrentUser() user: { userId: string }) {
    return ok(await this.service.myAssessments(user.userId));
  }

  @UseGuards(AuthGuard('jwt'))
  @Post('me/assessments')
  async submit(
    @CurrentUser() user: { userId: string },
    @Body() body: { round: AssessmentRound; answers: Array<{ questionId: string; score: number; photoKey?: string }> },
  ) {
    return ok(await this.service.submit(user.userId, body.round, body.answers));
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.DISTRICT_COORDINATOR)
  @Get('admin/assessments/summary')
  async summary() {
    return ok(await this.service.adminSummary());
  }
}
