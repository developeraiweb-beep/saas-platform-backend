"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const mpesa_controller_1 = require("./mpesa.controller");
describe('MpesaController', () => {
    let controller;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            controllers: [mpesa_controller_1.MpesaController],
        }).compile();
        controller = module.get(mpesa_controller_1.MpesaController);
    });
    it('should be defined', () => {
        expect(controller).toBeDefined();
    });
});
//# sourceMappingURL=mpesa.controller.spec.js.map