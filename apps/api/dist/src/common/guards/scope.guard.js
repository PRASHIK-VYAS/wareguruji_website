"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScopeGuard = void 0;
const common_1 = require("@nestjs/common");
let ScopeGuard = class ScopeGuard {
    canActivate(context) {
        const req = context.switchToHttp().getRequest();
        req.scope = {
            schoolIds: (req.user?.roles || [])
                .map((r) => r.schoolId)
                .filter(Boolean),
            districtIds: (req.user?.roles || [])
                .map((r) => r.districtId)
                .filter(Boolean),
            companyIds: (req.user?.roles || [])
                .map((r) => r.companyId)
                .filter(Boolean),
            isSuperAdmin: (req.user?.roles || []).some((r) => r.role === 'SUPER_ADMIN'),
        };
        return true;
    }
};
exports.ScopeGuard = ScopeGuard;
exports.ScopeGuard = ScopeGuard = __decorate([
    (0, common_1.Injectable)()
], ScopeGuard);
//# sourceMappingURL=scope.guard.js.map