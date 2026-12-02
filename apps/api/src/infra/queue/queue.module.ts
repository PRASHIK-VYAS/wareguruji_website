import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { EnvService } from '../../config/env.service';
import { NotificationsProcessor } from './notifications.processor';
import { MediaProcessor } from './media.processor';
import { CsrReminderProcessor } from './csr-reminder.processor';

@Module({
  imports: [
    BullModule.forRootAsync({
      inject: [EnvService],
      useFactory: (env: EnvService) => ({
        connection: { url: env.redisUrl },
      }),
    }),
    BullModule.registerQueue(
      { name: 'notifications' },
      { name: 'media' },
      { name: 'csr-reminders' },
      { name: 'reports' },
      { name: 'stats' },
    ),
  ],
  providers: [NotificationsProcessor, MediaProcessor, CsrReminderProcessor],
  exports: [BullModule],
})
export class QueueModule {}
