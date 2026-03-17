import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';
import { ConfigService } from '@nestjs/config';

import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

async function bootstrap() {

  const app = await NestFactory.create(AppModule);

  const config = app.get(ConfigService);

  // =========================
  // SECURITY HEADERS
  // =========================
  app.use(helmet());

  // =========================
  // STRICT CORS (FROM ENV)
  // =========================
  app.enableCors({
    origin: config.get<string>('FRONTEND_URL'),
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    credentials: true,
  });

  // =========================
  // GLOBAL VALIDATION PIPE
  // =========================
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // =========================
  // GLOBAL EXCEPTION FILTER
  // =========================
  app.useGlobalFilters(new HttpExceptionFilter());

  const port = config.get<number>('PORT') || 3001;

  await app.listen(port);
}

bootstrap();