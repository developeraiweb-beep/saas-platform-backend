import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { WebsitesService } from './websites.service';
import { WebsitesController } from './websites.controller';
import { Website } from './website.entity';

import { GeneratorModule } from '../generator/generator.module';
import { MpesaModule } from '../mpesa/mpesa.module';
import { DeploymentModule } from '../deployment/deployment.module';

import { TemplateSeeder } from './template.seeder';

@Module({
  imports: [
    TypeOrmModule.forFeature([Website]),
    GeneratorModule,
    MpesaModule,
    DeploymentModule,
  ],
  controllers: [WebsitesController],
  providers: [
    WebsitesService,
    TemplateSeeder,
  ],
  exports: [WebsitesService],
})
export class WebsitesModule {}