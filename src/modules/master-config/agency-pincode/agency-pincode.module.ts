import { Module } from '@nestjs/common';
import { AgencyPincodeController } from './agency-pincode.controller';
import { AgencyPincodeService } from './agency-pincode.service';

@Module({
  controllers: [AgencyPincodeController],
  providers: [AgencyPincodeService],
})
export class AgencyPincodeModule {}

