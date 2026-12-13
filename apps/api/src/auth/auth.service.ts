import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma.service';
import { AuthEntity } from './entity/auth.entity';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService
  ) {}

  async login(email: string, password: string): Promise<AuthEntity> {
    const normalizedEmail = email.trim().toLowerCase();
    const user = await this.prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    const DUMMY_PASSWORD_HASH =
      '$2b$10$CwTycUXWue0Thq9StjUM0uJ8r6hZ1Z5e5Q5e5Q5e5Q5e5Q5e5Q5e'; // bcrypt hash for 'dummyPassword'

    const hashToCompare = user?.password ?? DUMMY_PASSWORD_HASH;
    const isPasswordValid = await bcrypt.compare(password, hashToCompare);

    if (!user || !isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }
    const auth = new AuthEntity();
    auth.accessToken = this.jwtService.sign({ userId: user.id });
    return auth;
  }
}
