import { Injectable, UnauthorizedException, Logger } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from '../users/dto/create-user.dto';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      this.logger.warn(`User not found for email: ${email}`);
      return null;
    }
    if (!user.password) {
      this.logger.warn(`User found but no password set for email: ${email}`);
      return null;
    }
    const isPasswordValid = await bcrypt.compare(pass, user.password);
    if (isPasswordValid) {
      const { password, ...result } = user;
      return result;
    } else {
      this.logger.warn(`Password mismatch for email: ${email}`);
      return null;
    }
  }

  async login(user: any) {
    if (user.accessToken) {
      try {
        const publicKeyPath = path.join(__dirname, '../../../secrets/public.pem');
        const publicKey = fs.readFileSync(publicKeyPath, 'utf8');
        await this.jwtService.verifyAsync(user.accessToken, {
          secret: publicKey,
          algorithms: ['RS256'],
        });
        
        // If token is valid, return it
        this.logger.log(`Valid existing token found for user ${user.id}, reusing it.`);
        return {
          access_token: user.accessToken,
          user: {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            roleId: user.roleId,
            isActive: user.isActive,
          },
        };
      } catch (e) {
        this.logger.warn(`Existing token for user ${user.id} is invalid or expired: ${e.message}`);
        // Token expired or invalid, proceed to generate new one
      }
    }

    const payload = { username: user.email, sub: user.id, role: user.roleId };
    const accessToken = this.jwtService.sign(payload);
    await this.usersService.updateAccessToken(user.id, accessToken);

    return {
      access_token: accessToken,
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        roleId: user.roleId,
        isActive: user.isActive,
      },
    };
  }

  async logout(userId: number) {
    await this.usersService.updateAccessToken(userId, null);
    return { message: 'Logged out successfully' };
  }

  async register(createUserDto: CreateUserDto) {
    // Hash password
    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
    const userToCreate = { ...createUserDto, password: hashedPassword };
    return this.usersService.create(userToCreate);
  }
}
