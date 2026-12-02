import { Injectable } from '@nestjs/common';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { randomUUID } from 'crypto';
import { EnvService } from '../../config/env.service';

@Injectable()
export class StorageService {
  private readonly client: S3Client;
  private readonly bucket: string;
  private readonly publicUrl?: string;

  constructor(env: EnvService) {
    const s3 = env.s3;
    this.bucket = s3.bucket;
    this.publicUrl = s3.publicUrl;
    this.client = new S3Client({
      region: s3.region,
      endpoint: s3.endpoint,
      forcePathStyle: true,
      credentials: s3.accessKey && s3.secretKey
        ? { accessKeyId: s3.accessKey, secretAccessKey: s3.secretKey }
        : undefined,
    });
  }

  async presignUpload(params: {
    contentType: string;
    folder?: string;
    ext?: string;
  }) {
    const key = `${params.folder || 'uploads'}/${randomUUID()}${params.ext ? `.${params.ext}` : ''}`;
    const command = new PutObjectCommand({
      Bucket: this.bucket,
      Key: key,
      ContentType: params.contentType,
    });
    const uploadUrl = await getSignedUrl(this.client, command, { expiresIn: 600 });
    const publicUrl = this.publicUrl ? `${this.publicUrl}/${key}` : uploadUrl.split('?')[0];
    return { key, uploadUrl, publicUrl };
  }
}
