import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateWarehouseDto } from './dto/create-warehouse.dto';
import { UpdateWarehouseDto } from './dto/update-warehouse.dto';

type WarehouseRecord = {
  id: number;
  name: string;
  isActive: boolean;
};

@Injectable()
export class WarehouseService {
  private nextId = 1;
  private warehouses: WarehouseRecord[] = [];

  create(dto: CreateWarehouseDto) {
    const record: WarehouseRecord = {
      id: this.nextId++,
      name: dto.name,
      isActive: dto.isActive ?? true,
    };
    this.warehouses.push(record);
    return record;
  }

  findAll() {
    return this.warehouses;
  }

  findOne(id: number) {
    const record = this.warehouses.find((w) => w.id === id);
    if (!record) {
      throw new NotFoundException(`Warehouse with ID ${id} not found`);
    }
    return record;
  }

  update(id: number, dto: UpdateWarehouseDto) {
    const record = this.findOne(id);
    const updated: WarehouseRecord = {
      ...record,
      ...dto,
      isActive: dto.isActive ?? record.isActive,
    };
    this.warehouses = this.warehouses.map((w) => (w.id === id ? updated : w));
    return updated;
  }

  remove(id: number) {
    this.findOne(id);
    this.warehouses = this.warehouses.filter((w) => w.id !== id);
    return { message: 'Warehouse deleted successfully' };
  }
}

