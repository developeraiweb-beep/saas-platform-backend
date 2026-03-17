import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { Domain } from './domain.entity';
import { MpesaService } from '../mpesa/mpesa.service';

@Injectable()
export class DomainsService {

  constructor(
    @InjectRepository(Domain)
    private readonly domainsRepository: Repository<Domain>,

    private readonly mpesaService: MpesaService,
  ) {}

  // ADMIN: Create domain for marketplace
  async createDomain(name: string, price: number) {

    const existing = await this.domainsRepository.findOne({
      where: { name },
    });

    if (existing) {
      throw new BadRequestException('Domain already exists');
    }

    const domain = this.domainsRepository.create({
      name,
      price: price.toString(),
      available: true,
      isAssigned: false,
    });

    return this.domainsRepository.save(domain);
  }

  // Get all domains
  async getAllDomains() {
    return this.domainsRepository.find({
      order: { id: 'DESC' },
    });
  }

  // Marketplace domains
  async getAvailableDomains() {
    return this.domainsRepository.find({
      where: { available: true },
      order: { id: 'DESC' },
    });
  }

  // Purchase domain
  async purchaseDomain(
    id: number,
    userId: number,
    paymentReference: string,
  ) {

    const domain = await this.domainsRepository.findOne({
      where: { id },
    });

    if (!domain) {
      throw new NotFoundException('Domain not found');
    }

    if (domain.isAssigned) {
      throw new BadRequestException('Domain already sold');
    }

    // Verify payment
    const paymentValid =
      await this.mpesaService.verifyPayment(paymentReference);

    if (!paymentValid) {
      throw new BadRequestException('Payment verification failed');
    }

    domain.ownerId = userId;
    domain.available = false;
    domain.isAssigned = true;

    await this.domainsRepository.save(domain);

    return {
      message: 'Domain purchased successfully',
      domain,
    };
  }

}