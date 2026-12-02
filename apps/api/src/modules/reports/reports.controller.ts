import { Controller, Get, Param, Query, Res, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags } from '@nestjs/swagger';
import { Response } from 'express';
import { ReportsService } from './reports.service';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Role } from '@wareguruji/shared';

@ApiTags('reports')
@Controller()
export class ReportsController {
  constructor(private readonly service: ReportsService) {}

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.COMPANY_USER, Role.SUPER_ADMIN)
  @Get('company/reports/:id/pdf')
  async pdf(@Param('id') id: string, @Res() res: Response) {
    const buf = await this.service.csrProjectPdf(id);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="csr-${id}.pdf"`);
    res.send(buf);
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.DISTRICT_COORDINATOR)
  @Get('admin/reports/export')
  async export(@Query('format') format: string, @Res() res: Response) {
    if (format === 'xlsx') {
      const buf = await this.service.exportSchoolsXlsx();
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      res.setHeader('Content-Disposition', 'attachment; filename="schools.xlsx"');
      return res.send(buf);
    }
    const buf = await this.service.exportSchoolsXlsx();
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.send(buf);
  }
}
