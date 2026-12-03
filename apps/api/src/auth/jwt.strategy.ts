//src/auth/jwt.strategy.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UserService } from 'src/users/users.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(private userService: UserService) {
    const secretOrKey: string | undefined = process.env.jwtSecret;
    if (!secretOrKey) {
      throw new Error('Missing jwtSecret environment variable');
    }
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey,
    });
  }

  async validate(payload: { userId: string }) {
    const user = await this.userService.user(payload.userId);
    if (!user) {
      throw new UnauthorizedException();
    }

    return user;
  }
}
