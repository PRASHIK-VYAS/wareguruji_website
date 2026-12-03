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
exports.AcademyController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const academy_service_1 = require("./academy.service");
const envelope_1 = require("../../common/utils/envelope");
const public_decorator_1 = require("../../common/decorators/public.decorator");
let AcademyController = class AcademyController {
    service;
    constructor(service) {
        this.service = service;
    }
    async courses(lang) { return (0, envelope_1.ok)(await this.service.courses(lang || 'mr')); }
    async course(slug, lang) { return (0, envelope_1.ok)(await this.service.course(slug, lang || 'mr')); }
    async sessions(lang) { return (0, envelope_1.ok)(await this.service.sessions(lang || 'mr')); }
    async register(id, body) {
        return (0, envelope_1.ok)(await this.service.registerSession(id, body));
    }
};
exports.AcademyController = AcademyController;
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('courses'),
    __param(0, (0, common_1.Query)('lang')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AcademyController.prototype, "courses", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('courses/:slug'),
    __param(0, (0, common_1.Param)('slug')),
    __param(1, (0, common_1.Query)('lang')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], AcademyController.prototype, "course", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('sessions'),
    __param(0, (0, common_1.Query)('lang')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AcademyController.prototype, "sessions", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)('sessions/:id/register'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], AcademyController.prototype, "register", null);
exports.AcademyController = AcademyController = __decorate([
    (0, swagger_1.ApiTags)('academy'),
    (0, common_1.Controller)('academy'),
    __metadata("design:paramtypes", [academy_service_1.AcademyService])
], AcademyController);
//# sourceMappingURL=academy.controller.js.map