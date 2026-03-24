import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Roles } from '../../../common/decorators/roles.decorator';
import { CreateAgencyPincodeDto } from './dto/create-agency-pincode.dto';
import { UpdateAgencyPincodeDto } from './dto/update-agency-pincode.dto';
import { AgencyPincodeService } from './agency-pincode.service';

@ApiTags('Agency Pincodes')
@ApiBearerAuth()
@Roles('Admin', 'Manager')
@Controller('config/agency-pincodes')
export class AgencyPincodeController {
  constructor(private readonly agencyPincodeService: AgencyPincodeService) {}

  @Post()
  @ApiOperation({ summary: 'Create agency pincode' })
  @ApiResponse({ status: 201 })
  create(@Body() dto: CreateAgencyPincodeDto) {
    return this.agencyPincodeService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'List agency pincodes' })
  @ApiResponse({ status: 200 })
  findAll() {
    return this.agencyPincodeService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get agency pincode by id' })
  @ApiResponse({ status: 200 })
  findOne(@Param('id') id: string) {
    return this.agencyPincodeService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update agency pincode' })
  @ApiResponse({ status: 200 })
  update(@Param('id') id: string, @Body() dto: UpdateAgencyPincodeDto) {
    return this.agencyPincodeService.update(+id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete agency pincode' })
  @ApiResponse({ status: 200 })
  remove(@Param('id') id: string) {
    return this.agencyPincodeService.remove(+id);
  }
}

