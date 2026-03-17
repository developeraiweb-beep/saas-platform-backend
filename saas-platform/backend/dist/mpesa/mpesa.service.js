"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MpesaService = void 0;
const axios_1 = __importDefault(require("axios"));
const common_1 = require("@nestjs/common");
let MpesaService = class MpesaService {
    constructor() {
        this.shortCode = 'YOUR_SHORTCODE';
        this.passkey = 'YOUR_PASSKEY';
        this.consumerKey = 'YOUR_CONSUMER_KEY';
        this.consumerSecret = 'YOUR_CONSUMER_SECRET';
        this.callbackUrl = 'https://yourdomain.com/mpesa/callback';
    }
    async getAccessToken() {
        const response = await axios_1.default.get('https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials', {
            auth: {
                username: this.consumerKey,
                password: this.consumerSecret,
            },
        });
        return response.data.access_token;
    }
    async stkPush(phone, amount, orderId) {
        const token = await this.getAccessToken();
        const timestamp = new Date()
            .toISOString()
            .replace(/[-T:.Z]/g, '')
            .slice(0, 14);
        const password = Buffer.from(`${this.shortCode}${this.passkey}${timestamp}`).toString('base64');
        const payload = {
            BusinessShortCode: this.shortCode,
            Password: password,
            Timestamp: timestamp,
            TransactionType: 'CustomerPayBillOnline',
            Amount: amount,
            PartyA: phone,
            PartyB: this.shortCode,
            PhoneNumber: phone,
            CallBackURL: this.callbackUrl,
            AccountReference: `Order${orderId}`,
            TransactionDesc: `Payment for order ${orderId}`,
        };
        return axios_1.default.post('https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest', payload, {
            headers: { Authorization: `Bearer ${token}` },
        });
    }
    async verifyPayment(paymentReference) {
        return true;
    }
};
exports.MpesaService = MpesaService;
exports.MpesaService = MpesaService = __decorate([
    (0, common_1.Injectable)()
], MpesaService);
//# sourceMappingURL=mpesa.service.js.map