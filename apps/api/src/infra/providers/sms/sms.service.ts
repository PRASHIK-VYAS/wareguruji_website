import { Injectable, Logger } from '@nestjs/common';

export interface SmsProvider {
  sendOtp(mobile: string, code: string): Promise<void>;
}

@Injectable()
export class SmsService implements SmsProvider {
  private readonly logger = new Logger(SmsService.name);
  async sendOtp(mobile: string, code: string) {
    this.logger.log(`[ConsoleSMS] OTP ${code} -> +91${mobile}`);
  }
}
