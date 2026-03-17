import { Controller, Post, Body, Headers, UnauthorizedException } from '@nestjs/common';
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post('callback')
  async mpesaCallback(
    @Body() body: any,
    @Headers('x-callback-secret') secret: string,
  ) {

    if (secret !== process.env.MPESA_CALLBACK_SECRET) {
      throw new UnauthorizedException('Invalid callback source');
    }

    const result = body.Body.stkCallback;

    const orderId = parseInt(
      result.CallbackMetadata.Item.find(
        (i: any) => i.Name === 'AccountReference',
      ).Value.replace('Order', ''),
    );

    const transactionId =
      result.CallbackMetadata.Item.find(
        (i: any) => i.Name === 'MpesaReceiptNumber',
      )?.Value;

    const resultCode = result.ResultCode;

    await this.ordersService.handleMpesaCallback(
      orderId,
      resultCode,
      transactionId,
    );

    return { success: true };
  }
}