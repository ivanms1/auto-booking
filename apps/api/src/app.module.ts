import { join } from 'node:path';
import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { ThrottlerModule } from '@nestjs/throttler';
import { UsersModule } from './users/users.module';
import { BookingModule } from './bookings/bookings.module';
import { RoomModule } from './rooms/rooms.module';
import { CarModule } from './cars/cars.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    UsersModule,
    BookingModule,
    RoomModule,
    CarModule,
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '../../web', 'dist'),
    }),
    AuthModule,
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 5 }]),
  ],
})
export class AppModule {}
