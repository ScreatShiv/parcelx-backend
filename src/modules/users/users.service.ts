import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto) {
    // Hash the password before creating the user
    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
    const userToCreate = { ...createUserDto, password: hashedPassword };
    const { firstName, lastName, email, isActive, roleId } = userToCreate;
    await this.usersRepository.query(
      'CALL lg_masters.sp_create_user($1, $2, $3, $4, $5, $6)',
      [firstName, lastName, email, isActive ?? true, roleId, hashedPassword],
    );
    return { message: 'User created successfully' };
  }

  async findAll() {
    return this.usersRepository.query('SELECT * FROM lg_masters.sp_get_all_users()');
  }

  async findOne(id: number) {
    const result = await this.usersRepository.query(
      'SELECT * FROM lg_masters.sp_get_user_by_id($1)',
      [id],
    );
    if (!result || result.length === 0) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return result[0];
  }

  async findByEmail(email: string) {
    const result = await this.usersRepository.query(
      'SELECT * FROM lg_masters.sp_get_user_by_email($1)',
      [email],
    );
    if (result && result.length > 0) {
      return result[0];
    }
    return null;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    // We need to fetch the existing user to get current values if not provided in DTO
    // or we assume the SP handles nulls, but our SP updates all fields.
    // For simplicity, let's fetch first.
    const existingUser = await this.findOne(id);
    const updatedUser = { ...existingUser, ...updateUserDto };

    await this.usersRepository.query(
      'CALL lg_masters.sp_update_user($1, $2, $3, $4, $5, $6)',
      [
        id,
        updatedUser.firstName,
        updatedUser.lastName,
        updatedUser.email,
        updatedUser.isActive,
        updatedUser.roleId,
      ],
    );
    return { message: 'User updated successfully' };
  }

  async updateAccessToken(id: number, accessToken: string | null) {
    await this.usersRepository.query(
      'CALL lg_masters.sp_update_access_token($1, $2)',
      [id, accessToken],
    );
  }

  async remove(id: number) {
    await this.findOne(id); // Ensure user exists
    await this.usersRepository.query('CALL lg_masters.sp_delete_user($1)', [id]);
    return { message: 'User deleted successfully' };
  }
}
