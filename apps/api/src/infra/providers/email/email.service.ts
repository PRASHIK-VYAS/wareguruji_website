import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);
  async send(to: string, subject: string, body: string) {
    this.logger.log(`[ConsoleEmail] to=${to} subject=${subject} body=${body}`);
  }
}
