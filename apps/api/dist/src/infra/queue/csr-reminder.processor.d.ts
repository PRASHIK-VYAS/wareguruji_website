import { WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
export declare class CsrReminderProcessor extends WorkerHost {
    private readonly logger;
    process(job: Job): Promise<void>;
}
