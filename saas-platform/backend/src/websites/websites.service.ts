import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { Website } from './website.entity';
import { GeneratorService } from '../generator/generator.service';
import { MpesaService } from '../mpesa/mpesa.service';
import { DeploymentService } from '../deployment/deployment.service';

@Injectable()
export class WebsitesService {
  constructor(
    @InjectRepository(Website)
    private readonly websitesRepository: Repository<Website>,

    private readonly generator: GeneratorService,
    private readonly mpesaService: MpesaService,
    private readonly deploymentService: DeploymentService,
  ) {}

  // ADMIN: CREATE WEBSITE TEMPLATE
  async createWebsite(
    title: string,
    price: number,
    features?: string,
    description?: string,
    templateName?: string,
    htmlContent?: string,
  ) {
    const subdomain = this.generator.generateSubdomain(title);

    const existing = await this.websitesRepository.findOne({
      where: { subdomain },
    });

    if (existing) {
      throw new BadRequestException('Subdomain already exists');
    }

    const website = this.websitesRepository.create({
      title,
      price: price.toString(),
      features,
      description,
      templateName,
      htmlContent, // ✅ save template HTML
      subdomain,
      isAvailable: true,
      isPublished: false,
      isTemplate: true,
    });

    return this.websitesRepository.save(website);
  }

  // GET ALL WEBSITES
  async getAllWebsites() {
    return this.websitesRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  // MARKETPLACE: AVAILABLE + PUBLISHED
  async getAvailableWebsites() {
    return this.websitesRepository.find({
      where: { isAvailable: true, isPublished: true },
      order: { createdAt: 'DESC' },
    });
  }

  // MARKETPLACE: TEMPLATES ONLY
  async getTemplates() {
    return this.websitesRepository.find({
      where: { isTemplate: true, isPublished: true },
      order: { createdAt: 'DESC' },
    });
  }

  // TEMPLATE PREVIEW (JSON)
  async previewTemplate(id: number) {
    const template = await this.websitesRepository.findOne({
      where: { id, isTemplate: true },
    });

    if (!template) {
      throw new NotFoundException('Template not found');
    }

    return template;
  }

  // TEMPLATE PREVIEW HTML FOR IFRAME
  async getTemplateHtml(id: number) {
    const template = await this.websitesRepository.findOne({
      where: { id, isTemplate: true },
    });

    if (!template) return null;

    // return stored HTML
    return {
      htmlContent:
        template.htmlContent ||
        `<html><body><h1>${template.title}</h1></body></html>`,
    };
  }

  // ADMIN: PUBLISH TEMPLATE
  async publishTemplate(id: number) {
    const template = await this.websitesRepository.findOne({
      where: { id, isTemplate: true },
    });

    if (!template) throw new NotFoundException('Template not found');

    template.isPublished = true;
    await this.websitesRepository.save(template);

    return {
      message: 'Template published successfully',
      template,
    };
  }

  // USER DASHBOARD: OWNED WEBSITES
  async getUserWebsites(userId: number) {
    return this.websitesRepository.find({
      where: { ownerId: userId },
      order: { createdAt: 'DESC' },
    });
  }

  // PURCHASE WEBSITE TEMPLATE
  async purchaseWebsite(
    id: number,
    userId: number,
    paymentReference: string,
  ) {
    const website = await this.websitesRepository.findOne({
      where: { id },
    });

    if (!website)
      throw new NotFoundException('Website not found');

    if (!website.isAvailable)
      throw new BadRequestException('Website already sold');

    const paymentValid =
      await this.mpesaService.verifyPayment(
        paymentReference,
      );

    if (!paymentValid)
      throw new BadRequestException(
        'Payment verification failed',
      );

    website.ownerId = userId;
    website.isAvailable = false;
    website.isPublished = true;

    await this.websitesRepository.save(website);

    // AUTO DEPLOY WEBSITE
    const deployment =
      await this.deploymentService.deployWebsite(
        website.subdomain,
        website.htmlContent, // ✅ deploy HTML template
      );

    return {
      message:
        'Website purchased and deployed successfully',
      website,
      deployment,
    };
  }

  // AUTO GENERATE WEBSITE FOR USER
  async generateWebsite(
    userId: number,
    businessName: string,
    category: string,
  ) {
    const subdomain =
      this.generator.generateSubdomain(businessName);

    const pages =
      this.generator.generateDefaultPages(category);

    const website = this.websitesRepository.create({
      title: businessName,
      ownerId: userId,
      subdomain,
      pages,
      category,
      price: '0',
      isAvailable: false,
      isPublished: true,
    });

    return this.websitesRepository.save(website);
  }

  // USER: PUBLISH WEBSITE
  async publishWebsite(id: number, userId: number) {
    const website = await this.websitesRepository.findOne({
      where: { id, ownerId: userId },
    });

    if (!website)
      throw new NotFoundException('Website not found');

    website.isPublished = true;

    await this.websitesRepository.save(website);

    return {
      message: 'Website published successfully',
      website,
    };
  }
}