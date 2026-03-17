import { IsNumber, IsString, IsOptional } from 'class-validator';

export class TrackEventDto {

  @IsNumber()
  websiteId!: number;

  @IsString()
  page!: string;

  @IsOptional()
  @IsString()
  referrer?: string;

  @IsOptional()
  @IsString()
  device?: string;

  @IsString()
  visitorId!: string;

}