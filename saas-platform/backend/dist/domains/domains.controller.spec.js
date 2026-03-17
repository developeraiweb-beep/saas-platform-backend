"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const domains_controller_1 = require("./domains.controller");
describe('DomainsController', () => {
    let controller;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            controllers: [domains_controller_1.DomainsController],
        }).compile();
        controller = module.get(domains_controller_1.DomainsController);
    });
    it('should be defined', () => {
        expect(controller).toBeDefined();
    });
});
//# sourceMappingURL=domains.controller.spec.js.map