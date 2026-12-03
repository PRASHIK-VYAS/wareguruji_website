import { GeographyService } from './geography.service';
export declare class GeographyController {
    private readonly service;
    constructor(service: GeographyService);
    districts(acceptLang?: string, lang?: string): Promise<{
        data: {
            id: string;
            code: string;
            name: string;
            talukas: {
                id: string;
                code: string;
                name: string;
            }[];
        }[];
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
}
