import { join, resolve } from 'node:path';
import { existsSync } from 'node:fs';
import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { ThrottlerModule } from '@nestjs/throttler';
import { UsersModule } from './users/users.module';
import { BookingModule } from './bookings/bookings.module';
import { RoomModule } from './rooms/rooms.module';
import { CarModule } from './cars/cars.module';
import { AuthModule } from './auth/auth.module';

const webDistPath = resolve(
  process.env.WEB_DIST_PATH ?? join(__dirname, '../../web/dist')
);
const serveWeb = existsSync(join(webDistPath, 'index.html'));

@Module({
  imports: [
    UsersModule,
    BookingModule,
    RoomModule,
    CarModule,
    ...(serveWeb ? [ServeStaticModule.forRoot({ rootPath: webDistPath })] : []),
    AuthModule,
    ThrottlerModule.forRoot({
      throttlers: [{ ttl: 60_000, limit: 10 }],
      errorMessage: 'Too many attempts. Please wait before trying again.',
    }),
  ],
})
export class AppModule {}
