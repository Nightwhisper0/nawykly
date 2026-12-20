import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HealthController } from './health/health.controller.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { AuthController } from './auth/auth.controller.js';
import { HabitsController } from './habits/habits.controller.js';
import { FriendsController } from './friends/friends.controller.js';
import { AdminController } from './admin/admin.controller.js';
import { BillingController } from './billing/billing.controller.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', '../.env.local', '../.env'],
    }),
    PrismaModule,
  ],
  controllers: [
    HealthController,
    AuthController,
    HabitsController,
    FriendsController,
    AdminController,
    BillingController,
  ],
})
export class AppModule {}
