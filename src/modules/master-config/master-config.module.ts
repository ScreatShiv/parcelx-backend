import { Module } from '@nestjs/common';
import { WarehouseModule } from './warehouse/warehouse.module';
import { AgencyPincodeModule } from './agency-pincode/agency-pincode.module';

@Module({
  imports: [WarehouseModule, AgencyPincodeModule],
})
export class MasterConfigModule {}

