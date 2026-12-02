import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags } from '@nestjs/swagger';
import { NotificationsService } from './notifications.service';
import { ok } from '../../common/utils/envelope';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Role } from '@wareguruji/shared';

@ApiTags('notifications')
@Controller('admin/notifications')
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles(Role.SUPER_ADMIN, Role.DISTRICT_COORDINATOR)
export class NotificationsController {
  constructor(private readonly service: NotificationsService) {}
  @Post()
  async create(@CurrentUser() user: { userId: string }, @Body() body: any) {
    return ok(await this.service.broadcast(user.userId, body));
  }
}
