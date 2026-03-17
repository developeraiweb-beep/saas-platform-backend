import axios from 'axios';
import { Injectable } from '@nestjs/common';

@Injectable()
export class MpesaService {
  private shortCode = 'YOUR_SHORTCODE';
  private passkey = 'YOUR_PASSKEY';
  private consumerKey = 'YOUR_CONSUMER_KEY';
  private consumerSecret = 'YOUR_CONSUMER_SECRET';
  private callbackUrl = 'https://yourdomain.com/mpesa/callback';

  async getAccessToken(): Promise<string> {
    const response = await axios.get(
      'https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials',
      {
        auth: {
          username: this.consumerKey,
          password: this.consumerSecret,
        },
      }
    );
    return response.data.access_token;
  }

  async stkPush(phone: string, amount: number, orderId: number) {
    const token = await this.getAccessToken();
    const timestamp = new Date()
      .toISOString()
      .replace(/[-T:.Z]/g, '')
      .slice(0, 14); // YYYYMMDDHHMMSS

    const password = Buffer.from(
      `${this.shortCode}${this.passkey}${timestamp}`
    ).toString('base64');

    const payload = {
      BusinessShortCode: this.shortCode,
      Password: password,
      Timestamp: timestamp,
      TransactionType: 'CustomerPayBillOnline',
      Amount: amount,
      PartyA: phone, // user's phone
      PartyB: this.shortCode,
      PhoneNumber: phone,
      CallBackURL: this.callbackUrl,
      AccountReference: `Order${orderId}`,
      TransactionDesc: `Payment for order ${orderId}`,
    };

    return axios.post(
      'https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest',
      payload,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
  }

  async verifyPayment(paymentReference: string): Promise<boolean> {
    // Dummy verification logic
    // Replace with actual API integration
    return true;
  }
}