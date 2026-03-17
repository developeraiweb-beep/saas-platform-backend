import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { DomainsService } from './domains.service';
import { DomainsController } from './domains.controller';
import { Domain } from './domain.entity';

import { MpesaModule } from '../mpesa/mpesa.module'; //  ADD THIS

@Module({
  imports: [
    TypeOrmModule.forFeature([Domain]),
    MpesaModule, //  ADD THIS
  ],
  providers: [DomainsService],
  controllers: [DomainsController],
  exports: [DomainsService],
})
export class DomainsModule {}