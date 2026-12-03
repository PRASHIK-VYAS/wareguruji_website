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
exports.CsrController = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
const swagger_1 = require("@nestjs/swagger");
const csr_service_1 = require("./csr.service");
const envelope_1 = require("../../common/utils/envelope");
const current_user_decorator_1 = require("../../common/decorators/current-user.decorator");
const roles_decorator_1 = require("../../common/decorators/roles.decorator");
const roles_guard_1 = require("../../common/guards/roles.guard");
const shared_1 = require("@wareguruji/shared");
let CsrController = class CsrController {
    service;
    constructor(service) {
        this.service = service;
    }
    async myNeeds(user) { return (0, envelope_1.ok)(await this.service.myNeeds(user.userId)); }
    async createNeed(user, body) {
        return (0, envelope_1.ok)(await this.service.createNeed(user.userId, body));
    }
    async schoolProjects(user) { return (0, envelope_1.ok)(await this.service.schoolProjects(user.userId)); }
    async findSchools(districtId, need, level, budgetMax) {
        return (0, envelope_1.ok)(await this.service.companySchools({
            districtId, need,
            level: level ? parseInt(level, 10) : undefined,
            budgetMax: budgetMax ? parseInt(budgetMax, 10) : undefined,
        }));
    }
    async interest(user, body) {
        return (0, envelope_1.ok)(await this.service.showInterest(user.userId, body));
    }
    async companyProjects(user) {
        return (0, envelope_1.ok)(await this.service.companyProjects(user.userId));
    }
    async project(id) { return (0, envelope_1.ok)(await this.service.project(id)); }
    async match(user, body) {
        return (0, envelope_1.ok)(await this.service.match(user.userId, body));
    }
    async stage(id, body) {
        return (0, envelope_1.ok)(await this.service.updateStage(id, body.stage, body.notes));
    }
};
exports.CsrController = CsrController;
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Get)('me/csr/needs'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CsrController.prototype, "myNeeds", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Post)('me/csr/needs'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], CsrController.prototype, "createNeed", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Get)('me/csr/projects'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CsrController.prototype, "schoolProjects", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt'), roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(shared_1.Role.COMPANY_USER),
    (0, common_1.Get)('company/schools'),
    __param(0, (0, common_1.Query)('districtId')),
    __param(1, (0, common_1.Query)('need')),
    __param(2, (0, common_1.Query)('level')),
    __param(3, (0, common_1.Query)('budgetMax')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], CsrController.prototype, "findSchools", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt'), roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(shared_1.Role.COMPANY_USER),
    (0, common_1.Post)('company/interests'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], CsrController.prototype, "interest", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt'), roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(shared_1.Role.COMPANY_USER),
    (0, common_1.Get)('company/projects'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CsrController.prototype, "companyProjects", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt'), roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(shared_1.Role.COMPANY_USER, shared_1.Role.SUPER_ADMIN, shared_1.Role.SCHOOL_PRINCIPAL),
    (0, common_1.Get)('company/projects/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CsrController.prototype, "project", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt'), roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(shared_1.Role.SUPER_ADMIN),
    (0, common_1.Post)('admin/csr/match'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], CsrController.prototype, "match", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt'), roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(shared_1.Role.SUPER_ADMIN),
    (0, common_1.Patch)('admin/csr/projects/:id/stage'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], CsrController.prototype, "stage", null);
exports.CsrController = CsrController = __decorate([
    (0, swagger_1.ApiTags)('csr'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [csr_service_1.CsrService])
], CsrController);
//# sourceMappingURL=csr.controller.js.map