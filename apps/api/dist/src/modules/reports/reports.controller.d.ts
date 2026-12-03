import { Response } from 'express';
import { ReportsService } from './reports.service';
export declare class ReportsController {
    private readonly service;
    constructor(service: ReportsService);
    pdf(id: string, res: Response): Promise<void>;
    export(format: string, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
}
