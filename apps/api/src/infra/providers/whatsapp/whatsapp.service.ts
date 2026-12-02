import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class WhatsappService {
  private readonly logger = new Logger(WhatsappService.name);
  async send(to: string, body: string) {
    this.logger.log(`[ConsoleWhatsApp] to=${to} body=${body}`);
  }
}
