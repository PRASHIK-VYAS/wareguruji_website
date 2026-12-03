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
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
const swagger_1 = require("@nestjs/swagger");
const auth_service_1 = require("./auth.service");
const envelope_1 = require("../../common/utils/envelope");
const public_decorator_1 = require("../../common/decorators/public.decorator");
const current_user_decorator_1 = require("../../common/decorators/current-user.decorator");
const env_service_1 = require("../../config/env.service");
let AuthController = class AuthController {
    auth;
    env;
    constructor(auth, env) {
        this.auth = auth;
        this.env = env;
    }
    setCookies(res, accessToken, refreshToken) {
        const common = {
            httpOnly: true,
            secure: !this.env.isDev,
            sameSite: 'lax',
            domain: this.env.cookieDomain === 'localhost' ? undefined : this.env.cookieDomain,
            path: '/',
        };
        res.cookie('access_token', accessToken, { ...common, maxAge: 15 * 60 * 1000 });
        res.cookie('refresh_token', refreshToken, {
            ...common,
            maxAge: 30 * 24 * 60 * 60 * 1000,
        });
    }
    async requestOtp(body) {
        return (0, envelope_1.ok)(await this.auth.requestOtp(body.mobile, body.purpose || 'LOGIN'));
    }
    async verifyOtp(body, res) {
        const result = await this.auth.verifyOtp(body.mobile, body.code, body.purpose || 'LOGIN');
        this.setCookies(res, result.accessToken, result.refreshToken);
        return (0, envelope_1.ok)({ user: result.user });
    }
    async passwordLogin(body, res) {
        const result = await this.auth.passwordLogin(body);
        this.setCookies(res, result.accessToken, result.refreshToken);
        return (0, envelope_1.ok)({ user: result.user });
    }
    async signup(body, res) {
        const result = await this.auth.signup(body);
        this.setCookies(res, result.accessToken, result.refreshToken);
        return (0, envelope_1.ok)({ user: result.user });
    }
    async refresh(req, res) {
        const token = req.cookies?.refresh_token;
        const result = await this.auth.refresh(token);
        this.setCookies(res, result.accessToken, result.refreshToken);
        return (0, envelope_1.ok)({ user: result.user });
    }
    async logout(user, res) {
        await this.auth.logout(user.userId);
        res.clearCookie('access_token');
        res.clearCookie('refresh_token');
        return (0, envelope_1.ok)({ ok: true });
    }
    async me(user) {
        return (0, envelope_1.ok)(await this.auth.me(user.userId));
    }
    async sso(user) {
        return (0, envelope_1.ok)(await this.auth.me(user.userId));
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)('otp/request'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "requestOtp", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)('otp/verify'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "verifyOtp", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)('password/login'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "passwordLogin", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)('signup'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "signup", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)('refresh'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "refresh", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Post)('logout'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "logout", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Get)('me'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "me", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Get)('sso/session'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "sso", null);
exports.AuthController = AuthController = __decorate([
    (0, swagger_1.ApiTags)('auth'),
    (0, common_1.Controller)('auth'),
    __metadata("design:paramtypes", [auth_service_1.AuthService,
        env_service_1.EnvService])
], AuthController);
//# sourceMappingURL=auth.controller.js.map