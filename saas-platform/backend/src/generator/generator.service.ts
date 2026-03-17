import { Injectable } from '@nestjs/common';

@Injectable()
export class GeneratorService {

  generateSubdomain(name: string): string {
    return name
      .toLowerCase()
      .replace(/\s+/g, '')
      .replace(/[^a-z0-9]/g, '');
  }

  generateDefaultPages(category: string) {

    if (category === 'salon') {
      return [
        { title: 'Home', slug: '/' },
        { title: 'Services', slug: '/services' },
        { title: 'Gallery', slug: '/gallery' },
        { title: 'Contact', slug: '/contact' }
      ];
    }

    if (category === 'restaurant') {
      return [
        { title: 'Home', slug: '/' },
        { title: 'Menu', slug: '/menu' },
        { title: 'Gallery', slug: '/gallery' },
        { title: 'Contact', slug: '/contact' }
      ];
    }

    return [
      { title: 'Home', slug: '/' },
      { title: 'About', slug: '/about' },
      { title: 'Contact', slug: '/contact' }
    ];
  }
}