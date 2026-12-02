import { Module } from '@nestjs/common';
import { CsrController } from './csr.controller';
import { CsrService } from './csr.service';
@Module({ controllers: [CsrController], providers: [CsrService], exports: [CsrService] })
export class CsrModule {}
