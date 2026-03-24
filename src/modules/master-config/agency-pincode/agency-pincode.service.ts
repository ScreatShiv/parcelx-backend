import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAgencyPincodeDto } from './dto/create-agency-pincode.dto';
import { UpdateAgencyPincodeDto } from './dto/update-agency-pincode.dto';

type AgencyPincodeRecord = {
  id: number;
  agencyId: number;
  pincode: string;
  isActive: boolean;
};

@Injectable()
export class AgencyPincodeService {
  private nextId = 1;
  private records: AgencyPincodeRecord[] = [];

  create(dto: CreateAgencyPincodeDto) {
    const record: AgencyPincodeRecord = {
      id: this.nextId++,
      agencyId: dto.agencyId,
      pincode: dto.pincode,
      isActive: dto.isActive ?? true,
    };
    this.records.push(record);
    return record;
  }

  findAll() {
    return this.records;
  }

  findOne(id: number) {
    const record = this.records.find((r) => r.id === id);
    if (!record) {
      throw new NotFoundException(`AgencyPincode with ID ${id} not found`);
    }
    return record;
  }

  update(id: number, dto: UpdateAgencyPincodeDto) {
    const record = this.findOne(id);
    const updated: AgencyPincodeRecord = {
      ...record,
      ...dto,
      isActive: dto.isActive ?? record.isActive,
    };
    this.records = this.records.map((r) => (r.id === id ? updated : r));
    return updated;
  }

  remove(id: number) {
    this.findOne(id);
    this.records = this.records.filter((r) => r.id !== id);
    return { message: 'Agency pincode deleted successfully' };
  }
}

