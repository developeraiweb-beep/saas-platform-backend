import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller() // ✅ remove 'api'
export class AppController {
  constructor(private readonly appService: AppService) {}

  // Root API endpoint
  @Get()
  getHello() {
    return this.appService.getHello();
  }

  // Landing page JSON content
  @Get('landing')
  getLanding() {
    return this.appService.getLandingPage();
  }

  // Health check
  @Get('health')
  getHealth() {
    return {
      status: 'ok',
      service: 'ServiceHub API',
      uptime: process.uptime(),
    };
  }

  // Version info
  @Get('version')
  getVersion() {
    return {
      version: '1.0.0',
      name: 'ServiceHub SaaS API',
    };
  }
}