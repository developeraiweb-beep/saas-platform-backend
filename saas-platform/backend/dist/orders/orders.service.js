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
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const typeorm_2 = require("@nestjs/typeorm");
const order_entity_1 = require("./order.entity");
const product_entity_1 = require("../product/product.entity");
let OrdersService = class OrdersService {
    constructor(ordersRepo, productRepo, dataSource) {
        this.ordersRepo = ordersRepo;
        this.productRepo = productRepo;
        this.dataSource = dataSource;
    }
    async createOrder(user, product) {
        const order = this.ordersRepo.create({
            user,
            product,
            paymentStatus: 'pending',
        });
        return this.ordersRepo.save(order);
    }
    async handleMpesaCallback(orderId, resultCode, transactionId) {
        await this.dataSource.transaction(async (manager) => {
            const order = await manager.findOne(order_entity_1.Order, {
                where: { id: orderId },
                relations: ['product', 'user'],
            });
            if (!order)
                return;
            if (order.paymentStatus === 'paid')
                return;
            if (resultCode === 0) {
                order.paymentStatus = 'paid';
                order.mpesaTransactionId = transactionId ?? null;
                order.product.owner = order.user;
                order.product.isAssigned = true;
                await manager.save(product_entity_1.Product, order.product);
            }
            else {
                order.paymentStatus = 'failed';
            }
            await manager.save(order_entity_1.Order, order);
        });
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_2.InjectRepository)(order_entity_1.Order)),
    __param(1, (0, typeorm_2.InjectRepository)(product_entity_1.Product)),
    __metadata("design:paramtypes", [typeorm_1.Repository,
        typeorm_1.Repository,
        typeorm_1.DataSource])
], OrdersService);
//# sourceMappingURL=orders.service.js.map