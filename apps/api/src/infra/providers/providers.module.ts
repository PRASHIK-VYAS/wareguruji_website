import { Global, Module } from '@nestjs/common';
import { SmsService } from './sms/sms.service';
import { WhatsappService } from './whatsapp/whatsapp.service';
import { EmailService } from './email/email.service';

@Global()
@Module({
  providers: [SmsService, WhatsappService, EmailService],
  exports: [SmsService, WhatsappService, EmailService],
})
export class ProvidersModule {}
