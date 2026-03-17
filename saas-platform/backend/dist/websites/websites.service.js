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
exports.WebsitesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const typeorm_2 = require("@nestjs/typeorm");
const website_entity_1 = require("./website.entity");
const generator_service_1 = require("../generator/generator.service");
const mpesa_service_1 = require("../mpesa/mpesa.service");
const deployment_service_1 = require("../deployment/deployment.service");
let WebsitesService = class WebsitesService {
    constructor(websitesRepository, generator, mpesaService, deploymentService) {
        this.websitesRepository = websitesRepository;
        this.generator = generator;
        this.mpesaService = mpesaService;
        this.deploymentService = deploymentService;
    }
    async createWebsite(title, price, features) {
        const subdomain = this.generator.generateSubdomain(title);
        const existing = await this.websitesRepository.findOne({
            where: { subdomain },
        });
        if (existing) {
            throw new common_1.BadRequestException('Subdomain already exists');
        }
        const website = this.websitesRepository.create({
            title,
            price: price.toString(),
            features,
            subdomain,
            isAvailable: true,
            isPublished: false,
            isTemplate: true,
        });
        return this.websitesRepository.save(website);
    }
    async getAllWebsites() {
        return this.websitesRepository.find({
            order: { createdAt: 'DESC' },
        });
    }
    async getAvailableWebsites() {
        return this.websitesRepository.find({
            where: {
                isAvailable: true,
                isPublished: true,
            },
            order: { createdAt: 'DESC' },
        });
    }
    async getTemplates() {
        return this.websitesRepository.find({
            where: { isTemplate: true },
            order: { createdAt: 'DESC' },
        });
    }
    async previewTemplate(id) {
        const template = await this.websitesRepository.findOne({
            where: {
                id,
                isTemplate: true,
            },
        });
        if (!template) {
            throw new common_1.NotFoundException('Template not found');
        }
        return {
            title: template.title,
            features: template.features,
            pages: template.pages,
        };
    }
    async publishTemplate(id) {
        const template = await this.websitesRepository.findOne({
            where: { id, isTemplate: true },
        });
        if (!template) {
            throw new common_1.NotFoundException('Template not found');
        }
        template.isPublished = true;
        await this.websitesRepository.save(template);
        return {
            message: 'Template published successfully',
            template,
        };
    }
    async getUserWebsites(userId) {
        return this.websitesRepository.find({
            where: { ownerId: userId },
            order: { createdAt: 'DESC' },
        });
    }
    async purchaseWebsite(id, userId, paymentReference) {
        const website = await this.websitesRepository.findOne({
            where: { id },
        });
        if (!website) {
            throw new common_1.NotFoundException('Website not found');
        }
        if (!website.isAvailable) {
            throw new common_1.BadRequestException('Website already sold');
        }
        const paymentValid = await this.mpesaService.verifyPayment(paymentReference);
        if (!paymentValid) {
            throw new common_1.BadRequestException('Payment verification failed');
        }
        website.ownerId = userId;
        website.isAvailable = false;
        website.isPublished = true;
        await this.websitesRepository.save(website);
        const deployment = await this.deploymentService.deployWebsite(website.subdomain, website.pages);
        return {
            message: 'Website purchased and deployed successfully',
            website,
            deployment,
        };
    }
    async generateWebsite(userId, businessName, category) {
        const subdomain = this.generator.generateSubdomain(businessName);
        const pages = this.generator.generateDefaultPages(category);
        const website = this.websitesRepository.create({
            title: businessName,
            ownerId: userId,
            subdomain,
            pages,
            category,
            price: '0',
            isAvailable: false,
            isPublished: true,
        });
        return this.websitesRepository.save(website);
    }
    async publishWebsite(id, userId) {
        const website = await this.websitesRepository.findOne({
            where: { id, ownerId: userId },
        });
        if (!website) {
            throw new common_1.NotFoundException('Website not found');
        }
        website.isPublished = true;
        await this.websitesRepository.save(website);
        return {
            message: 'Website published successfully',
            website,
        };
    }
};
exports.WebsitesService = WebsitesService;
exports.WebsitesService = WebsitesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_2.InjectRepository)(website_entity_1.Website)),
    __metadata("design:paramtypes", [typeorm_1.Repository,
        generator_service_1.GeneratorService,
        mpesa_service_1.MpesaService,
        deployment_service_1.DeploymentService])
], WebsitesService);
//# sourceMappingURL=websites.service.js.map