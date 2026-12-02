import { Body, Controller, Delete, Get, Param, Post, Put, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags } from '@nestjs/swagger';
import { ContentCmsService } from './content-cms.service';
import { ok } from '../../common/utils/envelope';
import { Public } from '../../common/decorators/public.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Role } from '@wareguruji/shared';

@ApiTags('content')
@Controller()
export class ContentCmsController {
  constructor(private readonly service: ContentCmsService) {}

  @Public()
  @Get('content/:pageKey')
  async get(@Param('pageKey') pageKey: string) {
    return ok(await this.service.page(pageKey));
  }

  @Public()
  @Get('milestones')
  async milestones(@Query('lang') lang?: string) {
    return ok(await this.service.milestones(lang || 'mr'));
  }

  @Public()
  @Get('innovations')
  async innovations(@Query('lang') lang?: string) {
    return ok(await this.service.innovations(lang || 'mr'));
  }

  @Public()
  @Get('pillars')
  async pillars(@Query('lang') lang?: string) {
    return ok(await this.service.pillars(lang || 'mr'));
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_EDITOR)
  @Get('admin/content')
  async listPages() {
    return ok(await this.service.listPages());
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_EDITOR)
  @Put('admin/content/:pageKey/:sectionKey')
  async put(
    @Param('pageKey') pageKey: string,
    @Param('sectionKey') sectionKey: string,
    @Body() body: { blocks: object; sortOrder?: number },
  ) {
    return ok(
      await this.service.upsertSection(pageKey, sectionKey, body.blocks, body.sortOrder),
    );
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_EDITOR)
  @Post('admin/milestones')
  async saveMilestone(@Body() body: any) {
    return ok(await this.service.upsertMilestone(body));
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_EDITOR)
  @Delete('admin/milestones/:id')
  async delMilestone(@Param('id') id: string) {
    return ok(await this.service.deleteMilestone(id));
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_EDITOR)
  @Post('admin/innovations')
  async saveInnovation(@Body() body: any) {
    return ok(await this.service.upsertInnovation(body));
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_EDITOR)
  @Delete('admin/innovations/:id')
  async delInnovation(@Param('id') id: string) {
    return ok(await this.service.deleteInnovation(id));
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_EDITOR)
  @Put('admin/pillars/:key')
  async pillar(@Param('key') key: string, @Body() body: any) {
    return ok(await this.service.updatePillar(key, body));
  }
}
