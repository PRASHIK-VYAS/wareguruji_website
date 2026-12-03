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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReportsService = void 0;
const common_1 = require("@nestjs/common");
const pdfkit_1 = __importDefault(require("pdfkit"));
const exceljs_1 = __importDefault(require("exceljs"));
const prisma_service_1 = require("../../infra/database/prisma.service");
let ReportsService = class ReportsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async csrProjectPdf(projectId) {
        const p = await this.prisma.csrProject.findUnique({
            where: { id: projectId },
            include: { school: true, company: true, stages: true },
        });
        if (!p)
            throw new common_1.NotFoundException();
        return new Promise((resolve) => {
            const doc = new pdfkit_1.default();
            const chunks = [];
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
    async exportSchoolsXlsx() {
        const schools = await this.prisma.school.findMany({ include: { district: true } });
        const wb = new exceljs_1.default.Workbook();
        const ws = wb.addWorksheet('Schools');
        ws.addRow(['Name', 'UDISE', 'District', 'Level', 'Status', 'Students', 'Demo']);
        for (const s of schools) {
            ws.addRow([
                s.name,
                s.udiseCode,
                s.district.name?.en || s.district.name?.mr,
                s.currentLevel,
                s.status,
                s.studentCount,
                s.isDemo,
            ]);
        }
        const buf = await wb.xlsx.writeBuffer();
        return Buffer.from(buf);
    }
};
exports.ReportsService = ReportsService;
exports.ReportsService = ReportsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ReportsService);
//# sourceMappingURL=reports.service.js.map