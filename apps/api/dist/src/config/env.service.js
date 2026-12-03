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
exports.EnvService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const REQUIRED = ['DATABASE_URL', 'JWT_SECRET', 'JWT_REFRESH_SECRET'];
let EnvService = class EnvService {
    config;
    constructor(config) {
        this.config = config;
    }
    onModuleInit() {
        const missing = REQUIRED.filter((k) => !this.config.get(k) && !process.env[k]);
        if (missing.length) {
            throw new Error(`Missing required env: ${missing.join(', ')}`);
        }
    }
    get port() {
        return this.config.get('port') ?? 4000;
    }
    get corsOrigins() {
        return this.config.get('corsOrigins') ?? ['http://localhost:3000'];
    }
    get cookieDomain() {
        return this.config.get('cookieDomain') ?? 'localhost';
    }
    get isDev() {
        return (this.config.get('nodeEnv') ?? 'development') === 'development';
    }
    get jwtSecret() {
        return this.config.get('jwtSecret') || process.env.JWT_SECRET;
    }
    get jwtRefreshSecret() {
        return this.config.get('jwtRefreshSecret') || process.env.JWT_REFRESH_SECRET;
    }
    get redisUrl() {
        return this.config.get('redisUrl') || process.env.REDIS_URL || 'redis://localhost:6379';
    }
    get s3() {
        return this.config.get('s3');
    }
};
exports.EnvService = EnvService;
exports.EnvService = EnvService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], EnvService);
//# sourceMappingURL=env.service.js.map