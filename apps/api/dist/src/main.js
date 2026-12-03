"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const helmet_1 = __importDefault(require("helmet"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const app_module_1 = require("./app.module");
const env_service_1 = require("./config/env.service");
const http_exception_filter_1 = require("./common/filters/http-exception.filter");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, { bufferLogs: true });
    const env = app.get(env_service_1.EnvService);
    app.setGlobalPrefix('api/v1');
    app.use((0, helmet_1.default)({ contentSecurityPolicy: false }));
    app.use((0, cookie_parser_1.default)());
    app.enableCors({
        origin: env.corsOrigins,
        credentials: true,
    });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        transform: true,
        forbidNonWhitelisted: false,
    }));
    app.useGlobalFilters(new http_exception_filter_1.AllExceptionsFilter());
    const swagger = new swagger_1.DocumentBuilder()
        .setTitle('Wareguruji API')
        .setDescription('Mission Raytechi Shala API')
        .setVersion('1.0')
        .addCookieAuth('access_token')
        .build();
    swagger_1.SwaggerModule.setup('api/docs', app, swagger_1.SwaggerModule.createDocument(app, swagger));
    await app.listen(env.port, '0.0.0.0');
    console.log(`API listening on http://0.0.0.0:${env.port}`);
}
bootstrap();
//# sourceMappingURL=main.js.map