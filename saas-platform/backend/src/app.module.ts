import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';

import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { DomainsModule } from './domains/domains.module';
import { WebsitesModule } from './websites/websites.module';
import { MpesaModule } from './mpesa/mpesa.module';
import { OrdersModule } from './orders/orders.module';
import { AdminModule } from './admin/admin.module';

import { RolesGuard } from './auth/roles/roles.guard';

@Module({
  imports: [

    // =========================
    // ENV CONFIG (GLOBAL)
    // =========================
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // =========================
    // RATE LIMITING (ENV-BASED)
    // =========================
    ThrottlerModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => [
        {
          ttl: Number(config.get('RATE_LIMIT_TTL')) || 60,
          limit: Number(config.get('RATE_LIMIT_MAX')) || 100,
        },
      ],
    }),

    // =========================
    // DATABASE (ENV-BASED)
    // =========================
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST'),
        port: Number(config.get<string>('DB_PORT')),
        username: config.get<string>('DB_USERNAME'),
        password: config.get<string>('DB_PASSWORD'),
        database: config.get<string>('DB_NAME'),

        autoLoadEntities: true,

        // ✅ SAFE: Disabled in production
        synchronize: config.get<string>('NODE_ENV') !== 'production',
      }),
    }),

    AuthModule,
    UsersModule,
    DomainsModule,
    WebsitesModule,
    MpesaModule,
    OrdersModule,
    AdminModule,
  ],

  providers: [
    // Role-based access
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },

    // Global rate limiting
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}