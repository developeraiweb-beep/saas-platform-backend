import { IsNumber, IsString } from 'class-validator';

export class PurchaseDomainDto {
  @IsNumber()
  userId!: number;

  @IsString()
  paymentReference!: string;
}