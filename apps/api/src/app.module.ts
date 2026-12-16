import { resolve } from 'node:path';
import { existsSync } from 'node:fs';
import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { ThrottlerModule } from '@nestjs/throttler';
import { UsersModule } from './users/users.module';
import { BookingModule } from './bookings/bookings.module';
import { RoomModule } from './rooms/rooms.module';
import { CarModule } from './cars/cars.module';
import { AuthModule } from './auth/auth.module';

const webDistPath = process.env.WEB_DIST_PATH;

if (!webDistPath) {
  throw new Error('WEB_DIST_PATH must be set to the web build directory.');
}

const resolvedWebDistPath = resolve(webDistPath);

if (!existsSync(resolvedWebDistPath)) {
  throw new Error('WEB_DIST_PATH does not point to an existing directory.');
}

@Module({
  imports: [
    UsersModule,
    BookingModule,
    RoomModule,
    CarModule,
    ServeStaticModule.forRoot({
      rootPath: resolvedWebDistPath,
    }),
    AuthModule,
    ThrottlerModule.forRoot({
      throttlers: [{ ttl: 60_000, limit: 10 }],
      errorMessage: 'Too many attempts. Please wait before trying again.',
    }),
  ],
})
export class AppModule {}
