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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContentCmsController = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
const swagger_1 = require("@nestjs/swagger");
const content_cms_service_1 = require("./content-cms.service");
const envelope_1 = require("../../common/utils/envelope");
const public_decorator_1 = require("../../common/decorators/public.decorator");
const roles_decorator_1 = require("../../common/decorators/roles.decorator");
const roles_guard_1 = require("../../common/guards/roles.guard");
const shared_1 = require("@wareguruji/shared");
let ContentCmsController = class ContentCmsController {
    service;
    constructor(service) {
        this.service = service;
    }
    async get(pageKey) {
        return (0, envelope_1.ok)(await this.service.page(pageKey));
    }
    async milestones(lang) {
        return (0, envelope_1.ok)(await this.service.milestones(lang || 'mr'));
    }
    async innovations(lang) {
        return (0, envelope_1.ok)(await this.service.innovations(lang || 'mr'));
    }
    async pillars(lang) {
        return (0, envelope_1.ok)(await this.service.pillars(lang || 'mr'));
    }
    async listPages() {
        return (0, envelope_1.ok)(await this.service.listPages());
    }
    async put(pageKey, sectionKey, body) {
        return (0, envelope_1.ok)(await this.service.upsertSection(pageKey, sectionKey, body.blocks, body.sortOrder));
    }
    async saveMilestone(body) {
        return (0, envelope_1.ok)(await this.service.upsertMilestone(body));
    }
    async delMilestone(id) {
        return (0, envelope_1.ok)(await this.service.deleteMilestone(id));
    }
    async saveInnovation(body) {
        return (0, envelope_1.ok)(await this.service.upsertInnovation(body));
    }
    async delInnovation(id) {
        return (0, envelope_1.ok)(await this.service.deleteInnovation(id));
    }
    async pillar(key, body) {
        return (0, envelope_1.ok)(await this.service.updatePillar(key, body));
    }
};
exports.ContentCmsController = ContentCmsController;
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('content/:pageKey'),
    __param(0, (0, common_1.Param)('pageKey')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ContentCmsController.prototype, "get", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('milestones'),
    __param(0, (0, common_1.Query)('lang')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ContentCmsController.prototype, "milestones", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('innovations'),
    __param(0, (0, common_1.Query)('lang')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ContentCmsController.prototype, "innovations", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('pillars'),
    __param(0, (0, common_1.Query)('lang')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ContentCmsController.prototype, "pillars", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt'), roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(shared_1.Role.SUPER_ADMIN, shared_1.Role.CONTENT_EDITOR),
    (0, common_1.Get)('admin/content'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ContentCmsController.prototype, "listPages", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt'), roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(shared_1.Role.SUPER_ADMIN, shared_1.Role.CONTENT_EDITOR),
    (0, common_1.Put)('admin/content/:pageKey/:sectionKey'),
    __param(0, (0, common_1.Param)('pageKey')),
    __param(1, (0, common_1.Param)('sectionKey')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], ContentCmsController.prototype, "put", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt'), roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(shared_1.Role.SUPER_ADMIN, shared_1.Role.CONTENT_EDITOR),
    (0, common_1.Post)('admin/milestones'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ContentCmsController.prototype, "saveMilestone", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt'), roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(shared_1.Role.SUPER_ADMIN, shared_1.Role.CONTENT_EDITOR),
    (0, common_1.Delete)('admin/milestones/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ContentCmsController.prototype, "delMilestone", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt'), roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(shared_1.Role.SUPER_ADMIN, shared_1.Role.CONTENT_EDITOR),
    (0, common_1.Post)('admin/innovations'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ContentCmsController.prototype, "saveInnovation", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt'), roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(shared_1.Role.SUPER_ADMIN, shared_1.Role.CONTENT_EDITOR),
    (0, common_1.Delete)('admin/innovations/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ContentCmsController.prototype, "delInnovation", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt'), roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(shared_1.Role.SUPER_ADMIN, shared_1.Role.CONTENT_EDITOR),
    (0, common_1.Put)('admin/pillars/:key'),
    __param(0, (0, common_1.Param)('key')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ContentCmsController.prototype, "pillar", null);
exports.ContentCmsController = ContentCmsController = __decorate([
    (0, swagger_1.ApiTags)('content'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [content_cms_service_1.ContentCmsService])
], ContentCmsController);
//# sourceMappingURL=content-cms.controller.js.map