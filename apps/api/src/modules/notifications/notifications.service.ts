import { Injectable, Logger } from '@nestjs/common';
import { NotificationChannel } from '@prisma/client';
import { PrismaService } from '../../infra/database/prisma.service';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);
  constructor(private readonly prisma: PrismaService) {}

  async broadcast(actorId: string, body: {
    template: string;
    channel: NotificationChannel;
    audience: object;
    content: object;
  }) {
    const n = await this.prisma.notification.create({
      data: {
        template: body.template,
        channel: body.channel,
        audience: body.audience as object,
        body: body.content as object,
        status: 'QUEUED',
        actorId,
      },
    });
    this.logger.log(`Notification queued ${n.id}`);
    return n;
  }
}
