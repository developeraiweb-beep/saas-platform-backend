import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
  Request,
  NotFoundException,
  Header,
} from '@nestjs/common';

import { Request as ExpressRequest } from 'express';

import { WebsitesService } from './websites.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles/roles.decorator';
import { Role } from '../auth/roles/role.enum';

// DTO for purchasing
export class PurchaseWebsiteDto {
  paymentReference!: string;
}

// DTO for creating template
export class CreateWebsiteDto {
  title!: string;
  price!: number;
  features?: string;
  description?: string;
  templateName?: string;
  htmlContent?: string; // ✅ add html template
}

@Controller('websites')
export class WebsitesController {
  constructor(private readonly websitesService: WebsitesService) {}

  // PURCHASE WEBSITE
  @UseGuards(JwtAuthGuard)
  @Post(':id/buy')
  async purchase(
    @Param('id', ParseIntPipe) id: number,
    @Body() purchaseDto: PurchaseWebsiteDto,
    @Request() req: ExpressRequest,
  ) {
    return this.websitesService.purchaseWebsite(
      id,
      (req as any).user.id,
      purchaseDto.paymentReference,
    );
  }

  // ADMIN: CREATE WEBSITE TEMPLATE
  @UseGuards(JwtAuthGuard)
  @Roles(Role.ADMIN)
  @Post()
  create(@Body() body: CreateWebsiteDto) {
    return this.websitesService.createWebsite(
      body.title,
      body.price,
      body.features,
      body.description,
      body.templateName,
      body.htmlContent, // ✅ save html
    );
  } 

  // MARKETPLACE: GET ALL WEBSITES
  @Get()
  findAll() {
    return this.websitesService.getAllWebsites();
  }

  // MARKETPLACE: AVAILABLE WEBSITES
  @Get('available')
  available() {
    return this.websitesService.getAvailableWebsites();
  }

  // MARKETPLACE: TEMPLATE LIST
  @Get('templates')
  getTemplates() {
    return this.websitesService.getTemplates();
  }

  // TEMPLATE PREVIEW (JSON)
  @Get('templates/:id/preview')
  async previewTemplate(@Param('id', ParseIntPipe) id: number) {
    return this.websitesService.previewTemplate(id);
  }

  // TEMPLATE PREVIEW (HTML for iframe)
  @Get('templates/:id/preview-iframe')
  @Header('Content-Type', 'text/html')
  async previewTemplateIframe(
    @Param('id', ParseIntPipe) id: number,
  ) {
    const template =
      await this.websitesService.getTemplateHtml(id);

    if (!template) {
      throw new NotFoundException('Template not found');
    }

    return template.htmlContent;
  }

  // ADMIN: PUBLISH TEMPLATE
  @UseGuards(JwtAuthGuard)
  @Roles(Role.ADMIN)
  @Post('templates/:id/publish')
  async publishTemplate(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.websitesService.publishTemplate(id);
  }

  // USER DASHBOARD: OWNED WEBSITES
  @UseGuards(JwtAuthGuard)
  @Get('my-websites')
  getMyWebsites(@Request() req: ExpressRequest) {
    return this.websitesService.getUserWebsites(
      (req as any).user.id,
    );
  }

  // USER: PUBLISH WEBSITE
  @UseGuards(JwtAuthGuard)
  @Post(':id/publish')
  async publishWebsite(
    @Param('id', ParseIntPipe) id: number,
    @Request() req: ExpressRequest,
  ) {
    return this.websitesService.publishWebsite(
      id,
      (req as any).user.id,
    );
  }
}