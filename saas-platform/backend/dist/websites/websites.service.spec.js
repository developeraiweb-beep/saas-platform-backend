"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const websites_service_1 = require("./websites.service");
describe('WebsitesService', () => {
    let service;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [websites_service_1.WebsitesService],
        }).compile();
        service = module.get(websites_service_1.WebsitesService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
//# sourceMappingURL=websites.service.spec.js.map