"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const mpesa_service_1 = require("./mpesa.service");
describe('MpesaService', () => {
    let service;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [mpesa_service_1.MpesaService],
        }).compile();
        service = module.get(mpesa_service_1.MpesaService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
//# sourceMappingURL=mpesa.service.spec.js.map