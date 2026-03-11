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
    // Logic to reuse token removed as per user request
    // if (user.accessToken) { ... }

    const payload = { username: user.email, sub: user.id, role: user.roleId, userRole: user.roleName };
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
