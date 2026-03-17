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
exports.WebsitesController = exports.CreateWebsiteDto = exports.PurchaseWebsiteDto = void 0;
const common_1 = require("@nestjs/common");
const websites_service_1 = require("./websites.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const roles_decorator_1 = require("../auth/roles/roles.decorator");
const role_enum_1 = require("../auth/roles/role.enum");
class PurchaseWebsiteDto {
}
exports.PurchaseWebsiteDto = PurchaseWebsiteDto;
class CreateWebsiteDto {
}
exports.CreateWebsiteDto = CreateWebsiteDto;
let WebsitesController = class WebsitesController {
    constructor(websitesService) {
        this.websitesService = websitesService;
    }
    async purchase(id, purchaseDto, req) {
        return this.websitesService.purchaseWebsite(id, req.user.id, purchaseDto.paymentReference);
    }
    create(body) {
        return this.websitesService.createWebsite(body.title, body.price, body.features);
    }
    findAll() {
        return this.websitesService.getAllWebsites();
    }
    available() {
        return this.websitesService.getAvailableWebsites();
    }
    getTemplates() {
        return this.websitesService.getTemplates();
    }
    async previewTemplate(id) {
        return this.websitesService.previewTemplate(id);
    }
    async publishTemplate(id) {
        return this.websitesService.publishTemplate(id);
    }
    getMyWebsites(req) {
        return this.websitesService.getUserWebsites(req.user.id);
    }
    async publishWebsite(id, req) {
        return this.websitesService.publishWebsite(id, req.user.id);
    }
};
exports.WebsitesController = WebsitesController;
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Post)(':id/buy'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, PurchaseWebsiteDto, Object]),
    __metadata("design:returntype", Promise)
], WebsitesController.prototype, "purchase", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.ADMIN),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateWebsiteDto]),
    __metadata("design:returntype", void 0)
], WebsitesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], WebsitesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('available'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], WebsitesController.prototype, "available", null);
__decorate([
    (0, common_1.Get)('templates'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], WebsitesController.prototype, "getTemplates", null);
__decorate([
    (0, common_1.Get)('templates/:id/preview'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], WebsitesController.prototype, "previewTemplate", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.ADMIN),
    (0, common_1.Post)('templates/:id/publish'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], WebsitesController.prototype, "publishTemplate", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Get)('my-websites'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], WebsitesController.prototype, "getMyWebsites", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Post)(':id/publish'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], WebsitesController.prototype, "publishWebsite", null);
exports.WebsitesController = WebsitesController = __decorate([
    (0, common_1.Controller)('websites'),
    __metadata("design:paramtypes", [websites_service_1.WebsitesService])
], WebsitesController);
//# sourceMappingURL=websites.controller.js.map