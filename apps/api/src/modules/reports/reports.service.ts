import { Injectable, NotFoundException } from '@nestjs/common';
import PDFDocument from 'pdfkit';
import ExcelJS from 'exceljs';
import { PrismaService } from '../../infra/database/prisma.service';

@Injectable()
export class ReportsService {
  constructor(private readonly prisma: PrismaService) {}

  async csrProjectPdf(projectId: string): Promise<Buffer> {
    const p = await this.prisma.csrProject.findUnique({
      where: { id: projectId },
      include: { school: true, company: true, stages: true },
    });
    if (!p) throw new NotFoundException();
    return new Promise((resolve) => {
      const doc = new PDFDocument();
      const chunks: Buffer[] = [];
      doc.on('data', (c) => chunks.push(c));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.fontSize(18).text('CSR Impact Report — wareguruji.com');
      doc.moveDown();
      doc.fontSize(12).text(`Project: ${p.title}`);
      doc.text(`School: ${p.school.name}`);
      doc.text(`Company: ${p.company.name}`);
      doc.text(`Stage: ${p.currentStage}`);
      doc.text(`Budget (INR): ${p.budgetInr ?? '—'}`);
      doc.moveDown().text('Stage history:');
      for (const s of p.stages) {
        doc.text(`- ${s.stage} ${s.completedAt ? `(done ${s.completedAt.toISOString().slice(0, 10)})` : ''}`);
      }
      doc.end();
    });
  }

  async exportSchoolsXlsx(): Promise<Buffer> {
    const schools = await this.prisma.school.findMany({ include: { district: true } });
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet('Schools');
    ws.addRow(['Name', 'UDISE', 'District', 'Level', 'Status', 'Students', 'Demo']);
    for (const s of schools) {
      ws.addRow([
        s.name,
        s.udiseCode,
        (s.district.name as any)?.en || (s.district.name as any)?.mr,
        s.currentLevel,
        s.status,
        s.studentCount,
        s.isDemo,
      ]);
    }
    const buf = await wb.xlsx.writeBuffer();
    return Buffer.from(buf);
  }
}
