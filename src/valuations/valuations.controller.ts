import { Body, Controller, Post } from '@nestjs/common';
import { ValuationsService } from './valuations.service';
import { CreateValuationDto } from './dto/create-valuation.dto';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('valuations')
@Controller('valuations')
export class ValuationsController {
  constructor(private readonly valuations: ValuationsService) {}

  @Post()
  create(@Body() dto: CreateValuationDto) {
    return this.valuations.create(dto);
  }
}
