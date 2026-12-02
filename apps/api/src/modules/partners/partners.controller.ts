import { Body, Controller, Delete, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags } from '@nestjs/swagger';
import { PartnersService } from './partners.service';
import { ok } from '../../common/utils/envelope';
import { Public } from '../../common/decorators/public.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Role } from '@wareguruji/shared';

@ApiTags('partners')
@Controller()
export class PartnersController {
  constructor(private readonly service: PartnersService) {}

  @Public()
  @Get('partners')
  async list(@Query('lang') lang?: string) {
    return ok(await this.service.list(lang || 'mr'));
  }

  @Public()
  @Get('partners/:slug')
  async one(@Param('slug') slug: string, @Query('lang') lang?: string) {
    return ok(await this.service.bySlug(slug, lang || 'mr'));
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_EDITOR)
  @Post('admin/partners')
  async upsert(@Body() body: any) {
    return ok(await this.service.upsert(body));
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_EDITOR)
  @Delete('admin/partners/:id')
  async remove(@Param('id') id: string) {
    return ok(await this.service.softDelete(id));
  }
}
