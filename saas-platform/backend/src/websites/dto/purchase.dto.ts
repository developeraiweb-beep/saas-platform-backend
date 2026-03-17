import { IsString, IsNumber } from 'class-validator';

export class PurchaseDto {

  @IsNumber()
  userId!: number;           // Buyer ID

  @IsString()
  paymentReference!: string; // Mpesa transaction reference

}