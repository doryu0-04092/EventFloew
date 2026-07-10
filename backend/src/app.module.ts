import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { EventsModule } from './events/events.module';
import { ReservationsModule } from './reservations/reservations.module';
import { TagImagesModule } from './tag-images/tag-images.module';
import { S3Module } from './s3/s3.module';
import { validate } from './config/env.validation';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, validate }),
    PrismaModule,
    AuthModule,
    EventsModule,
    ReservationsModule,
    TagImagesModule,
    S3Module,
  ],
})
export class AppModule {}
