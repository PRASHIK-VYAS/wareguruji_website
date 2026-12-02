import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Logger } from '@nestjs/common';

@Processor('media')
export class MediaProcessor extends WorkerHost {
  private readonly logger = new Logger(MediaProcessor.name);
  async process(job: Job) {
    this.logger.log(`Media job ${job.name}: ${JSON.stringify(job.data)}`);
  }
}
