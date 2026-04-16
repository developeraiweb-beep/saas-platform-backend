import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {

  // API root info
  getHello() {
    return {
      status: 'ok',
      message: 'Welcome to SaaS Platform API!',
      features: [
        'User authentication & roles',
        'Domain & website management',
        'Mpesa payments integration',
        'Orders & subscriptions',
        'Admin dashboard & analytics',
      ],
      contact: {
        email: 'Ronald@mpmahes.com',
        phone: '+255760342004',
      },
      docs: '/api/docs',
    };
  }

  // Landing page data for frontend
  getLandingPage() {
    return {
      title: 'ServiceHub - Build & Manage Your SaaS',

      hero: {
        headline: 'Create, manage, and scale your online services effortlessly',
        subHeadline:
          'All-in-one platform for domains, websites, payments, and user management.',
        cta: 'Get Started',
        ctaLink: '/signup',
      },

      sections: [
        {
          title: 'Powerful Dashboard',
          description:
            'Manage your users, websites, and subscriptions from one place.',
          icon: 'dashboard',
        },
        {
          title: 'Seamless Payments',
          description:
            'Integrated Mpesa support for smooth and secure transactions.',
          icon: 'payments',
        },
        {
          title: 'Analytics & Reports',
          description:
            'Track your growth and performance with built-in analytics tools.',
          icon: 'analytics',
        },
      ],

      pricing: [
        {
          name: 'Starter',
          price: 0,
          features: ['1 Website', 'Basic Support', 'Free Templates'],
        },
        {
          name: 'Pro',
          price: 29,
          features: ['5 Websites', 'Custom Domain', 'Priority Support'],
        },
        {
          name: 'Business',
          price: 99,
          features: ['Unlimited Websites', 'Analytics', 'Admin Dashboard'],
        },
      ],

      footer: {
        text: '© 2026 ServiceHub. All rights reserved.',
        links: [
          { label: 'Terms', url: '/terms' },
          { label: 'Privacy', url: '/privacy' },
          { label: 'Contact', url: '/contact' },
        ],
      },
    };
  }
}