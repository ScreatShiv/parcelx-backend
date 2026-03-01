import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { Role } from './entities/role.entity';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Role)
    private rolesRepository: Repository<Role>,
  ) {}

  async create(createRoleDto: CreateRoleDto) {
    const { name, description } = createRoleDto;
    await this.rolesRepository.query(
      'CALL lg_masters.sp_create_role($1, $2)',
      [name, description],
    );
    return { message: 'Role created successfully' };
  }

  async findAll() {
    return this.rolesRepository.query('SELECT * FROM lg_masters.sp_get_all_roles()');
  }

  async findOne(id: number) {
    const result = await this.rolesRepository.query(
      'SELECT * FROM lg_masters.sp_get_role_by_id($1)',
      [id],
    );
    if (!result || result.length === 0) {
      throw new NotFoundException(`Role with ID ${id} not found`);
    }
    return result[0];
  }

  async update(id: number, updateRoleDto: UpdateRoleDto) {
    const existingRole = await this.findOne(id);
    const updatedRole = { ...existingRole, ...updateRoleDto };

    await this.rolesRepository.query(
      'CALL lg_masters.sp_update_role($1, $2, $3)',
      [id, updatedRole.name, updatedRole.description],
    );
    return { message: 'Role updated successfully' };
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.rolesRepository.query('CALL lg_masters.sp_delete_role($1)', [id]);
    return { message: 'Role deleted successfully' };
  }
}
