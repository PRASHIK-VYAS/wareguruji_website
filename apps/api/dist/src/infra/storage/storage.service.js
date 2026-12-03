"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StorageService = void 0;
const common_1 = require("@nestjs/common");
const client_s3_1 = require("@aws-sdk/client-s3");
const s3_request_presigner_1 = require("@aws-sdk/s3-request-presigner");
const crypto_1 = require("crypto");
const env_service_1 = require("../../config/env.service");
let StorageService = class StorageService {
    client;
    bucket;
    publicUrl;
    constructor(env) {
        const s3 = env.s3;
        this.bucket = s3.bucket;
        this.publicUrl = s3.publicUrl;
        this.client = new client_s3_1.S3Client({
            region: s3.region,
            endpoint: s3.endpoint,
            forcePathStyle: true,
            credentials: s3.accessKey && s3.secretKey
                ? { accessKeyId: s3.accessKey, secretAccessKey: s3.secretKey }
                : undefined,
        });
    }
    async presignUpload(params) {
        const key = `${params.folder || 'uploads'}/${(0, crypto_1.randomUUID)()}${params.ext ? `.${params.ext}` : ''}`;
        const command = new client_s3_1.PutObjectCommand({
            Bucket: this.bucket,
            Key: key,
            ContentType: params.contentType,
        });
        const uploadUrl = await (0, s3_request_presigner_1.getSignedUrl)(this.client, command, { expiresIn: 600 });
        const publicUrl = this.publicUrl ? `${this.publicUrl}/${key}` : uploadUrl.split('?')[0];
        return { key, uploadUrl, publicUrl };
    }
};
exports.StorageService = StorageService;
exports.StorageService = StorageService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [env_service_1.EnvService])
], StorageService);
//# sourceMappingURL=storage.service.js.map