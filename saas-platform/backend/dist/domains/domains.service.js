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
exports.DomainsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const typeorm_2 = require("@nestjs/typeorm");
const domain_entity_1 = require("./domain.entity");
const mpesa_service_1 = require("../mpesa/mpesa.service");
let DomainsService = class DomainsService {
    constructor(domainsRepository, mpesaService) {
        this.domainsRepository = domainsRepository;
        this.mpesaService = mpesaService;
    }
    async createDomain(name, price) {
        const existing = await this.domainsRepository.findOne({
            where: { name },
        });
        if (existing) {
            throw new common_1.BadRequestException('Domain already exists');
        }
        const domain = this.domainsRepository.create({
            name,
            price: price.toString(),
            available: true,
            isAssigned: false,
        });
        return this.domainsRepository.save(domain);
    }
    async getAllDomains() {
        return this.domainsRepository.find({
            order: { id: 'DESC' },
        });
    }
    async getAvailableDomains() {
        return this.domainsRepository.find({
            where: { available: true },
            order: { id: 'DESC' },
        });
    }
    async purchaseDomain(id, userId, paymentReference) {
        const domain = await this.domainsRepository.findOne({
            where: { id },
        });
        if (!domain) {
            throw new common_1.NotFoundException('Domain not found');
        }
        if (domain.isAssigned) {
            throw new common_1.BadRequestException('Domain already sold');
        }
        const paymentValid = await this.mpesaService.verifyPayment(paymentReference);
        if (!paymentValid) {
            throw new common_1.BadRequestException('Payment verification failed');
        }
        domain.ownerId = userId;
        domain.available = false;
        domain.isAssigned = true;
        await this.domainsRepository.save(domain);
        return {
            message: 'Domain purchased successfully',
            domain,
        };
    }
};
exports.DomainsService = DomainsService;
exports.DomainsService = DomainsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_2.InjectRepository)(domain_entity_1.Domain)),
    __metadata("design:paramtypes", [typeorm_1.Repository,
        mpesa_service_1.MpesaService])
], DomainsService);
//# sourceMappingURL=domains.service.js.map