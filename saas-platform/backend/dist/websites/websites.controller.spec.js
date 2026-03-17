"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const websites_controller_1 = require("./websites.controller");
describe('WebsitesController', () => {
    let controller;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            controllers: [websites_controller_1.WebsitesController],
        }).compile();
        controller = module.get(websites_controller_1.WebsitesController);
    });
    it('should be defined', () => {
        expect(controller).toBeDefined();
    });
});
//# sourceMappingURL=websites.controller.spec.js.map