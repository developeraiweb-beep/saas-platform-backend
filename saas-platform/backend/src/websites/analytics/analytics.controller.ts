import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
  Request,
} from '@nestjs/common';

import { Request as ExpressRequest } from 'express';
import { AnalyticsService } from './analytics.service';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';
import { TrackEventDto } from './dto/track-event.dto';

@Controller('analytics')
export class AnalyticsController {

  constructor(
    private readonly analyticsService: AnalyticsService,
  ) {}

  // PUBLIC: TRACK VISITS
  @Post('track')
  track(@Body() dto: TrackEventDto) {
    return this.analyticsService.trackEvent(dto);
  }

  // PROTECTED: GET WEBSITE STATS
  @UseGuards(JwtAuthGuard)
  @Get(':websiteId/stats')
  async getStats(
    @Param('websiteId', ParseIntPipe) websiteId: number,
    @Request() req: ExpressRequest,
  ) {

    return this.analyticsService.getWebsiteStats(
      websiteId,
      (req as any).user.id,
    );

  }

}