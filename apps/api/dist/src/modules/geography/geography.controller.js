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
exports.GeographyController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const geography_service_1 = require("./geography.service");
const envelope_1 = require("../../common/utils/envelope");
const public_decorator_1 = require("../../common/decorators/public.decorator");
let GeographyController = class GeographyController {
    service;
    constructor(service) {
        this.service = service;
    }
    async districts(acceptLang, lang) {
        const locale = (lang || acceptLang || 'mr').slice(0, 2);
        return (0, envelope_1.ok)(await this.service.districts(locale));
    }
};
exports.GeographyController = GeographyController;
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('districts'),
    __param(0, (0, common_1.Headers)('accept-language')),
    __param(1, (0, common_1.Query)('lang')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], GeographyController.prototype, "districts", null);
exports.GeographyController = GeographyController = __decorate([
    (0, swagger_1.ApiTags)('geography'),
    (0, common_1.Controller)('geography'),
    __metadata("design:paramtypes", [geography_service_1.GeographyService])
], GeographyController);
//# sourceMappingURL=geography.controller.js.map