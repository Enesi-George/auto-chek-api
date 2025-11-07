import { Controller, Get, Param, Post, Body, Query } from '@nestjs/common';
import { VehiclesService } from './vehicles.service';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { ApiQuery, ApiTags } from '@nestjs/swagger';

@ApiTags('vehicles')
@Controller('vehicles')
export class VehiclesController {
  constructor(private readonly vehicles: VehiclesService) {}

  @Post()
  create(@Body() dto: CreateVehicleDto) {
    return this.vehicles.create(dto);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.vehicles.findById(id);
  }

  @Get()
  @ApiQuery({ name: 'vin', required: false, description: 'VIN to find or ingest vehicle' })
  async findByVin(@Query('vin') vin?: string) {
    if (vin) return this.vehicles.findOrFetchByVin(vin);
    return this.vehicles.findAll();
  }
}
