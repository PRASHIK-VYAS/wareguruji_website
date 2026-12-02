import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags } from '@nestjs/swagger';
import { CsrProjectStage } from '@prisma/client';
import { CsrService } from './csr.service';
import { ok } from '../../common/utils/envelope';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Role } from '@wareguruji/shared';

@ApiTags('csr')
@Controller()
export class CsrController {
  constructor(private readonly service: CsrService) {}

  @UseGuards(AuthGuard('jwt'))
  @Get('me/csr/needs')
  async myNeeds(@CurrentUser() user: { userId: string }) { return ok(await this.service.myNeeds(user.userId)); }

  @UseGuards(AuthGuard('jwt'))
  @Post('me/csr/needs')
  async createNeed(@CurrentUser() user: { userId: string }, @Body() body: any) {
    return ok(await this.service.createNeed(user.userId, body));
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('me/csr/projects')
  async schoolProjects(@CurrentUser() user: { userId: string }) { return ok(await this.service.schoolProjects(user.userId)); }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.COMPANY_USER)
  @Get('company/schools')
  async findSchools(
    @Query('districtId') districtId?: string,
    @Query('need') need?: string,
    @Query('level') level?: string,
    @Query('budgetMax') budgetMax?: string,
  ) {
    return ok(await this.service.companySchools({
      districtId, need,
      level: level ? parseInt(level, 10) : undefined,
      budgetMax: budgetMax ? parseInt(budgetMax, 10) : undefined,
    }));
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.COMPANY_USER)
  @Post('company/interests')
  async interest(@CurrentUser() user: { userId: string }, @Body() body: any) {
    return ok(await this.service.showInterest(user.userId, body));
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.COMPANY_USER)
  @Get('company/projects')
  async companyProjects(@CurrentUser() user: { userId: string }) {
    return ok(await this.service.companyProjects(user.userId));
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.COMPANY_USER, Role.SUPER_ADMIN, Role.SCHOOL_PRINCIPAL)
  @Get('company/projects/:id')
  async project(@Param('id') id: string) { return ok(await this.service.project(id)); }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.SUPER_ADMIN)
  @Post('admin/csr/match')
  async match(@CurrentUser() user: { userId: string }, @Body() body: any) {
    return ok(await this.service.match(user.userId, body));
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.SUPER_ADMIN)
  @Patch('admin/csr/projects/:id/stage')
  async stage(@Param('id') id: string, @Body() body: { stage: CsrProjectStage; notes?: string }) {
    return ok(await this.service.updateStage(id, body.stage, body.notes));
  }
}
