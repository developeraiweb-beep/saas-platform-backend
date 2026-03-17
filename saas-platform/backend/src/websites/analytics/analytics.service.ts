import { Injectable, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Analytics } from './analytics.entity';
import { Website } from '../website.entity';

@Injectable()
export class AnalyticsService {

  constructor(
    @InjectRepository(Analytics)
    private readonly analyticsRepo: Repository<Analytics>,

    @InjectRepository(Website)
    private readonly websiteRepo: Repository<Website>,
  ) {}

  async trackEvent(data: any) {

    const event = this.analyticsRepo.create({
      websiteId: data.websiteId,
      page: data.page,
      referrer: data.referrer,
      device: data.device,
      visitorId: data.visitorId,
    });

    return this.analyticsRepo.save(event);
  }

  async getWebsiteStats(
    websiteId: number,
    userId: number,
  ) {

    const website = await this.websiteRepo.findOne({
      where: { id: websiteId },
    });

    if (!website) {
      throw new ForbiddenException('Website not found');
    }

    if (website.ownerId !== userId) {
      throw new ForbiddenException('Access denied');
    }

    const totalVisits =
      await this.analyticsRepo.count({
        where: { websiteId },
      });

    const uniqueVisitors =
      await this.analyticsRepo
        .createQueryBuilder('a')
        .select('COUNT(DISTINCT a.visitorId)', 'count')
        .where('a.websiteId = :websiteId', { websiteId })
        .getRawOne();

    return {
      totalVisits,
      uniqueVisitors: Number(uniqueVisitors.count),
    };
  }

}