import {
  Controller,
  Get,
  Param,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Website } from '../websites/website.entity';

@Controller('site')
export class PublicController {

  constructor(
    @InjectRepository(Website)
    private readonly websiteRepo: Repository<Website>,
  ) {}

  @Get(':subdomain')
  async loadSite(
    @Param('subdomain') subdomain: string,
  ) {

    const site = await this.websiteRepo.findOne({
      where: {
        subdomain,
        isPublished: true,
      },
    });

    if (!site) {
      throw new NotFoundException('Site not found');
    }

    return site.pages;
  }

} 