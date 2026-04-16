import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DeepPartial } from 'typeorm';
import { Website } from './website.entity';

@Injectable()
export class TemplateSeeder implements OnModuleInit {
  constructor(
    @InjectRepository(Website)
    private readonly websiteRepo: Repository<Website>,
  ) {}

  async onModuleInit() {
    const count = await this.websiteRepo.count();
    if (count > 0) return;

    const templates: DeepPartial<Website>[] = [
      {
        title: 'Business Pro',
        templateName: 'business-pro',  // must exist
        category: 'Business',
        price: '49.00',
        subdomain: 'business-template',
        isTemplate: true,
        isAvailable: true,
        description: 'A professional business website template suitable for startups and enterprises.',
        features: 'Responsive design, Contact form, Blog section',
        pages: {},
        isPublished: false,
      },
      {
        title: 'Ecommerce Store',
        templateName: 'ecommerce-store',
        category: 'Ecommerce',
        price: '79.00',
        subdomain: 'ecommerce-template',
        isTemplate: true,
        isAvailable: true,
        description: 'A ready-to-use e-commerce template optimized for online sales and product display.',
        features: 'Product catalog, Shopping cart, Payment integration',
        pages: {},
        isPublished: false,
      },
      {
        title: 'Portfolio',
        templateName: 'portfolio',
        category: 'Portfolio',
        price: '39.00',
        subdomain: 'portfolio-template',
        isTemplate: true,
        isAvailable: true,
        description: 'Showcase your creative work or personal portfolio with a clean and modern layout.',
        features: 'Gallery, About me section, Contact form',
        pages: {},
        isPublished: false,
      },
      {
        title: 'Restaurant',
        templateName: 'restaurant',
        category: 'Food',
        price: '59.00',
        subdomain: 'restaurant-template',
        isTemplate: true,
        isAvailable: true,
        description: 'A modern and elegant template for restaurants, cafes, and food services.',
        features: 'Menu display, Reservations, Events calendar',
        pages: {},
        isPublished: false,
      },
      {
        title: 'Agency',
        templateName: 'agency',
        category: 'Agency',
        price: '69.00',
        subdomain: 'agency-template',
        isTemplate: true,
        isAvailable: true,
        description: 'Perfect for creative agencies, marketing firms, and consulting businesses.',
        features: 'Portfolio showcase, Team section, Services listing',
        pages: {},
        isPublished: false,
      },
    ];

    await this.websiteRepo.save(templates);
    console.log('Website templates seeded successfully!');
  }
}