import { PartialType } from '@nestjs/swagger';
import { CreateAgencyPincodeDto } from './create-agency-pincode.dto';

export class UpdateAgencyPincodeDto extends PartialType(CreateAgencyPincodeDto) {}

