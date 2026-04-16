import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // =========================
  // GLOBAL PREFIX
  // =========================
  app.setGlobalPrefix('api');

  // =========================
  // CORS (FRONTEND ACCESS)
  // =========================
  app.enableCors({
    origin: true, // ✅ allow all origins properly
    credentials: true,
  });

  // =========================
  // GLOBAL VALIDATION
  // =========================
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // =========================
  // PORT
  // =========================
  const port = process.env.PORT || 3001;

  await app.listen(port);

  console.log(`🚀 SaaS API running on: http://localhost:${port}/api`);
}
bootstrap();