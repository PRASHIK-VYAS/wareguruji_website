import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Logger } from '@nestjs/common';

@Processor('csr-reminders')
export class CsrReminderProcessor extends WorkerHost {
  private readonly logger = new Logger(CsrReminderProcessor.name);
  async process(job: Job) {
    this.logger.log(`CSR reminder job ${job.name}: ${JSON.stringify(job.data)}`);
  }
}
