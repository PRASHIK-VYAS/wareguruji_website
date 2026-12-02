import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { UsersService } from './users.service';
import { ok } from '../../common/utils/envelope';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Role as SharedRole } from '@wareguruji/shared';
import { PrismaService } from '../../infra/database/prisma.service';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('users')
@Controller()
export class UsersController {
  constructor(
    private readonly service: UsersService,
    private readonly prisma: PrismaService,
  ) {}

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(SharedRole.SUPER_ADMIN)
  @Get('admin/users')
  async list() { return ok(await this.service.list()); }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(SharedRole.SUPER_ADMIN)
  @Post('admin/users/roles')
  async role(@Body() body: { userId: string; role: Role; schoolId?: string; districtId?: string; companyId?: string }) {
    return ok(await this.service.assignRole(body.userId, body.role, body));
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(SharedRole.SUPER_ADMIN, SharedRole.DISTRICT_COORDINATOR)
  @Get('admin/teachers/star')
  async stars(@Query('districtId') districtId?: string) {
    return ok(await this.service.starTeachers(districtId));
  }

  @Public()
  @Post('contact')
  async contact(@Body() body: { name: string; mobile: string; email?: string; message: string }) {
    return ok(await this.prisma.contactMessage.create({ data: body }));
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('me/resources')
  async resources(@Query('audience') audience?: string) {
    return ok(await this.prisma.resource.findMany({
      where: audience === 'PUBLIC' ? { audience: 'PUBLIC' } : undefined,
      orderBy: { createdAt: 'desc' },
    }));
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(SharedRole.COMPANY_USER)
  @Get('company/profile')
  async companyProfile() {
    return ok(await this.prisma.company.findFirst({ where: { deletedAt: null } }));
  }
}
