"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const throttler_1 = require("@nestjs/throttler");
const configuration_1 = require("./config/configuration");
const config_app_module_1 = require("./config/config-app.module");
const database_module_1 = require("./infra/database/database.module");
const cache_module_1 = require("./infra/cache/cache.module");
const queue_module_1 = require("./infra/queue/queue.module");
const storage_module_1 = require("./infra/storage/storage.module");
const providers_module_1 = require("./infra/providers/providers.module");
const auth_module_1 = require("./modules/auth/auth.module");
const users_module_1 = require("./modules/users/users.module");
const schools_module_1 = require("./modules/schools/schools.module");
const geography_module_1 = require("./modules/geography/geography.module");
const levels_module_1 = require("./modules/levels/levels.module");
const assessments_module_1 = require("./modules/assessments/assessments.module");
const media_module_1 = require("./modules/media/media.module");
const news_module_1 = require("./modules/news/news.module");
const campaigns_module_1 = require("./modules/campaigns/campaigns.module");
const events_module_1 = require("./modules/events/events.module");
const academy_module_1 = require("./modules/academy/academy.module");
const partners_module_1 = require("./modules/partners/partners.module");
const csr_module_1 = require("./modules/csr/csr.module");
const notifications_module_1 = require("./modules/notifications/notifications.module");
const reports_module_1 = require("./modules/reports/reports.module");
const stats_module_1 = require("./modules/stats/stats.module");
const content_cms_module_1 = require("./modules/content-cms/content-cms.module");
const onboarding_module_1 = require("./modules/onboarding/onboarding.module");
const health_module_1 = require("./modules/health/health.module");
const audit_log_module_1 = require("./modules/audit-log/audit-log.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                load: [configuration_1.configuration],
                envFilePath: ['.env', '../../.env'],
            }),
            config_app_module_1.ConfigAppModule,
            throttler_1.ThrottlerModule.forRoot([{ ttl: 60000, limit: 120 }]),
            database_module_1.DatabaseModule,
            cache_module_1.CacheModule,
            queue_module_1.QueueModule,
            storage_module_1.StorageModule,
            providers_module_1.ProvidersModule,
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            schools_module_1.SchoolsModule,
            geography_module_1.GeographyModule,
            levels_module_1.LevelsModule,
            assessments_module_1.AssessmentsModule,
            media_module_1.MediaModule,
            news_module_1.NewsModule,
            campaigns_module_1.CampaignsModule,
            events_module_1.EventsModule,
            academy_module_1.AcademyModule,
            partners_module_1.PartnersModule,
            csr_module_1.CsrModule,
            notifications_module_1.NotificationsModule,
            reports_module_1.ReportsModule,
            stats_module_1.StatsModule,
            content_cms_module_1.ContentCmsModule,
            onboarding_module_1.OnboardingModule,
            health_module_1.HealthModule,
            audit_log_module_1.AuditLogModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map