
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as fs from 'fs';
import * as path from 'path';
import { UsersService } from '../users/users.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private configService: ConfigService,
    private usersService: UsersService,
  ) {
    const publicKeyPath = path.join(__dirname, '../../../secrets/public.pem');
    const publicKey = fs.readFileSync(publicKeyPath, 'utf8');
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: publicKey,
      algorithms: ['RS256'],
      passReqToCallback: true,
    });
  }

  async validate(req: any, payload: any) {
    const token = ExtractJwt.fromAuthHeaderAsBearerToken()(req);
    const user = await this.usersService.findOne(payload.sub);

    if (!user) {
      console.log(`User ${payload.sub} not found during token validation`);
      throw new UnauthorizedException('Session expired or invalid token');
    }

    if (user.accessToken !== token) {
      console.log(`Token mismatch for user ${payload.sub}`);
      console.log('Incoming token:', token ? token.substring(0, 20) + '...' : 'null');
      console.log('Stored token:  ', user.accessToken ? user.accessToken.substring(0, 20) + '...' : 'null');
      throw new UnauthorizedException('Session expired or invalid token');
    }

    return { userId: payload.sub, username: payload.username, role: payload.role, roleName: user.roleName };
  }
}
