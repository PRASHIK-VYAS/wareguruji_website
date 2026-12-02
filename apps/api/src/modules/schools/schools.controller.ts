import { Controller, Get, Param, Query, UseGuards, Headers } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags } from '@nestjs/swagger';
import { SchoolsService } from './schools.service';
import { ok } from '../../common/utils/envelope';
import { Public } from '../../common/decorators/public.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Role } from '@wareguruji/shared';

@ApiTags('schools')
@Controller()
export class SchoolsController {
  constructor(private readonly service: SchoolsService) {}

  @Public()
  @Get('schools')
  async list(
    @Query('districtId') districtId?: string,
    @Query('level') level?: string,
    @Query('lang') lang?: string,
    @Headers('accept-language') acceptLang?: string,
  ) {
    return ok(
      await this.service.list({
        districtId,
        level: level ? parseInt(level, 10) : undefined,
        lang: lang || acceptLang?.slice(0, 2) || 'mr',
      }),
    );
  }

  @Public()
  @Get('schools/:slug')
  async bySlug(@Param('slug') slug: string, @Query('lang') lang?: string) {
    return ok(await this.service.bySlug(slug, lang || 'mr'));
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('me/school')
  async me(@CurrentUser() user: { userId: string }) {
    return ok(await this.service.mySchool(user.userId));
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.DISTRICT_COORDINATOR)
  @Get('admin/schools')
  async admin(
    @Query('districtId') districtId?: string,
    @Query('talukaId') talukaId?: string,
    @Query('level') level?: string,
    @Query('q') q?: string,
  ) {
    return ok(
      await this.service.adminList({
        districtId,
        talukaId,
        level: level ? parseInt(level, 10) : undefined,
        q,
      }),
    );
  }
}
