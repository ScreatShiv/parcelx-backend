import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString, Length } from 'class-validator';

export class CreateAgencyPincodeDto {
  @ApiProperty({ example: 1 })
  @IsNotEmpty({ message: 'agencyId is required' })
  @IsNumber({}, { message: 'agencyId must be a number' })
  agencyId: number;

  @ApiProperty({ example: '400001' })
  @IsNotEmpty({ message: 'pincode is required' })
  @IsString({ message: 'pincode must be a string' })
  @Length(4, 10, { message: 'pincode length must be between 4 and 10' })
  pincode: string;

  @ApiProperty({ required: false, default: true })
  @IsOptional()
  @IsBoolean({ message: 'isActive must be a boolean value' })
  isActive?: boolean;
}

