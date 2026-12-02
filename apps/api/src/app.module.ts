import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { configuration } from './config/configuration';
import { ConfigAppModule } from './config/config-app.module';
import { DatabaseModule } from './infra/database/database.module';
import { CacheModule } from './infra/cache/cache.module';
import { QueueModule } from './infra/queue/queue.module';
import { StorageModule } from './infra/storage/storage.module';
import { ProvidersModule } from './infra/providers/providers.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { SchoolsModule } from './modules/schools/schools.module';
import { GeographyModule } from './modules/geography/geography.module';
import { LevelsModule } from './modules/levels/levels.module';
import { AssessmentsModule } from './modules/assessments/assessments.module';
import { MediaModule } from './modules/media/media.module';
import { NewsModule } from './modules/news/news.module';
import { CampaignsModule } from './modules/campaigns/campaigns.module';
import { EventsModule } from './modules/events/events.module';
import { AcademyModule } from './modules/academy/academy.module';
import { PartnersModule } from './modules/partners/partners.module';
import { CsrModule } from './modules/csr/csr.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { ReportsModule } from './modules/reports/reports.module';
import { StatsModule } from './modules/stats/stats.module';
import { ContentCmsModule } from './modules/content-cms/content-cms.module';
import { OnboardingModule } from './modules/onboarding/onboarding.module';
import { HealthModule } from './modules/health/health.module';
import { AuditLogModule } from './modules/audit-log/audit-log.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      envFilePath: ['.env', '../../.env'],
    }),
    ConfigAppModule,
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 120 }]),
    DatabaseModule,
    CacheModule,
    QueueModule,
    StorageModule,
    ProvidersModule,
    AuthModule,
    UsersModule,
    SchoolsModule,
    GeographyModule,
    LevelsModule,
    AssessmentsModule,
    MediaModule,
    NewsModule,
    CampaignsModule,
    EventsModule,
    AcademyModule,
    PartnersModule,
    CsrModule,
    NotificationsModule,
    ReportsModule,
    StatsModule,
    ContentCmsModule,
    OnboardingModule,
    HealthModule,
    AuditLogModule,
  ],
})
export class AppModule {}
