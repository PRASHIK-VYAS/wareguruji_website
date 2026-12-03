import { EnvService } from '../../config/env.service';
export declare class StorageService {
    private readonly client;
    private readonly bucket;
    private readonly publicUrl?;
    constructor(env: EnvService);
    presignUpload(params: {
        contentType: string;
        folder?: string;
        ext?: string;
    }): Promise<{
        key: string;
        uploadUrl: string;
        publicUrl: string;
    }>;
}
