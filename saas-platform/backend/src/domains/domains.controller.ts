import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';

import { DomainsService } from './domains.service';
import { PurchaseDomainDto } from './dto/purchase-domain.dto';

@Controller('domains')
export class DomainsController {
  constructor(private readonly domainsService: DomainsService) {}

  // Create domain (Admin)
  @Post()
  create(@Body() body: { name: string; price: number }) {
    return this.domainsService.createDomain(body.name, body.price);
  }

  // Get all domains
  @Get()
  findAll() {
    return this.domainsService.getAllDomains();
  }

  // Get available domains
  @Get('available')
  available() {
    return this.domainsService.getAvailableDomains();
  }

  // Purchase domain
  @Post(':id/buy')
  async buyDomain(
    @Param('id', ParseIntPipe) id: number,
    @Body() purchaseDto: PurchaseDomainDto,
  ) {
    return this.domainsService.purchaseDomain(
      id,
      purchaseDto.userId,
      purchaseDto.paymentReference,
    );
  }
}