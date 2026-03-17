import { Controller, Post, Body } from '@nestjs/common';
import { MpesaService } from './mpesa.service';

@Controller('mpesa')
export class MpesaController {
  constructor(private mpesaService: MpesaService) {}

  @Post('pay')
  async pay(@Body() body: { phone: string; amount: number; orderId: number }) {
    const { phone, amount, orderId } = body;
    return this.mpesaService.stkPush(phone, amount, orderId);
  }

  @Post('callback')
  async callback(@Body() body: any) {
    // This is Safaricom's response
    console.log('M-Pesa Callback:', JSON.stringify(body));
    // TODO: update order status in DB based on body.Body.stkCallback.ResultCode
  }
}