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
exports.SchoolsController = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
const swagger_1 = require("@nestjs/swagger");
const schools_service_1 = require("./schools.service");
const envelope_1 = require("../../common/utils/envelope");
const public_decorator_1 = require("../../common/decorators/public.decorator");
const current_user_decorator_1 = require("../../common/decorators/current-user.decorator");
const roles_decorator_1 = require("../../common/decorators/roles.decorator");
const roles_guard_1 = require("../../common/guards/roles.guard");
const shared_1 = require("@wareguruji/shared");
let SchoolsController = class SchoolsController {
    service;
    constructor(service) {
        this.service = service;
    }
    async list(districtId, level, lang, acceptLang) {
        return (0, envelope_1.ok)(await this.service.list({
            districtId,
            level: level ? parseInt(level, 10) : undefined,
            lang: lang || acceptLang?.slice(0, 2) || 'mr',
        }));
    }
    async bySlug(slug, lang) {
        return (0, envelope_1.ok)(await this.service.bySlug(slug, lang || 'mr'));
    }
    async me(user) {
        return (0, envelope_1.ok)(await this.service.mySchool(user.userId));
    }
    async admin(districtId, talukaId, level, q) {
        return (0, envelope_1.ok)(await this.service.adminList({
            districtId,
            talukaId,
            level: level ? parseInt(level, 10) : undefined,
            q,
        }));
    }
};
exports.SchoolsController = SchoolsController;
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('schools'),
    __param(0, (0, common_1.Query)('districtId')),
    __param(1, (0, common_1.Query)('level')),
    __param(2, (0, common_1.Query)('lang')),
    __param(3, (0, common_1.Headers)('accept-language')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], SchoolsController.prototype, "list", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('schools/:slug'),
    __param(0, (0, common_1.Param)('slug')),
    __param(1, (0, common_1.Query)('lang')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], SchoolsController.prototype, "bySlug", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Get)('me/school'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SchoolsController.prototype, "me", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt'), roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(shared_1.Role.SUPER_ADMIN, shared_1.Role.DISTRICT_COORDINATOR),
    (0, common_1.Get)('admin/schools'),
    __param(0, (0, common_1.Query)('districtId')),
    __param(1, (0, common_1.Query)('talukaId')),
    __param(2, (0, common_1.Query)('level')),
    __param(3, (0, common_1.Query)('q')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], SchoolsController.prototype, "admin", null);
exports.SchoolsController = SchoolsController = __decorate([
    (0, swagger_1.ApiTags)('schools'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [schools_service_1.SchoolsService])
], SchoolsController);
//# sourceMappingURL=schools.controller.js.map