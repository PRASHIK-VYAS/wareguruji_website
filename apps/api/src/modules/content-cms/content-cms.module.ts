import { Module } from '@nestjs/common';
import { ContentCmsController } from './content-cms.controller';
import { ContentCmsService } from './content-cms.service';
@Module({ controllers: [ContentCmsController], providers: [ContentCmsService] })
export class ContentCmsModule {}
