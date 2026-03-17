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
exports.AnalyticsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const analytics_entity_1 = require("./analytics.entity");
const website_entity_1 = require("../website.entity");
let AnalyticsService = class AnalyticsService {
    constructor(analyticsRepo, websiteRepo) {
        this.analyticsRepo = analyticsRepo;
        this.websiteRepo = websiteRepo;
    }
    async trackEvent(data) {
        const event = this.analyticsRepo.create({
            websiteId: data.websiteId,
            page: data.page,
            referrer: data.referrer,
            device: data.device,
            visitorId: data.visitorId,
        });
        return this.analyticsRepo.save(event);
    }
    async getWebsiteStats(websiteId, userId) {
        const website = await this.websiteRepo.findOne({
            where: { id: websiteId },
        });
        if (!website) {
            throw new common_1.ForbiddenException('Website not found');
        }
        if (website.ownerId !== userId) {
            throw new common_1.ForbiddenException('Access denied');
        }
        const totalVisits = await this.analyticsRepo.count({
            where: { websiteId },
        });
        const uniqueVisitors = await this.analyticsRepo
            .createQueryBuilder('a')
            .select('COUNT(DISTINCT a.visitorId)', 'count')
            .where('a.websiteId = :websiteId', { websiteId })
            .getRawOne();
        return {
            totalVisits,
            uniqueVisitors: Number(uniqueVisitors.count),
        };
    }
};
exports.AnalyticsService = AnalyticsService;
exports.AnalyticsService = AnalyticsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(analytics_entity_1.Analytics)),
    __param(1, (0, typeorm_1.InjectRepository)(website_entity_1.Website)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], AnalyticsService);
//# sourceMappingURL=analytics.service.js.map