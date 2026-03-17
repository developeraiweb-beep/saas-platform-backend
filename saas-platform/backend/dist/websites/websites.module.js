"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebsitesModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const websites_service_1 = require("./websites.service");
const websites_controller_1 = require("./websites.controller");
const website_entity_1 = require("./website.entity");
const generator_module_1 = require("../generator/generator.module");
const mpesa_module_1 = require("../mpesa/mpesa.module");
const deployment_module_1 = require("../deployment/deployment.module");
let WebsitesModule = class WebsitesModule {
};
exports.WebsitesModule = WebsitesModule;
exports.WebsitesModule = WebsitesModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([website_entity_1.Website]),
            generator_module_1.GeneratorModule,
            mpesa_module_1.MpesaModule,
            deployment_module_1.DeploymentModule,
        ],
        providers: [
            websites_service_1.WebsitesService,
        ],
        controllers: [
            websites_controller_1.WebsitesController,
        ],
        exports: [
            websites_service_1.WebsitesService,
        ],
    })
], WebsitesModule);
//# sourceMappingURL=websites.module.js.map