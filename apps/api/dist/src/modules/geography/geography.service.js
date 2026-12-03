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
exports.GeographyService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../infra/database/prisma.service");
const shared_1 = require("@wareguruji/shared");
let GeographyService = class GeographyService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async districts(lang = 'mr') {
        const rows = await this.prisma.district.findMany({
            orderBy: { code: 'asc' },
            include: { talukas: true },
        });
        return rows.map((d) => ({
            id: d.id,
            code: d.code,
            name: (0, shared_1.pickLocalized)(d.name, lang),
            talukas: d.talukas.map((t) => ({
                id: t.id,
                code: t.code,
                name: (0, shared_1.pickLocalized)(t.name, lang),
            })),
        }));
    }
};
exports.GeographyService = GeographyService;
exports.GeographyService = GeographyService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], GeographyService);
//# sourceMappingURL=geography.service.js.map