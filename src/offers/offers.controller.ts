import { Controller, Get, Query } from '@nestjs/common';
import { OffersService, Offer } from './offers.service';
import { ApiQuery, ApiTags } from '@nestjs/swagger';

@ApiTags('offers')
@Controller('offers')
export class OffersController {
  constructor(private readonly offers: OffersService) {}

  @Get()
  @ApiQuery({ name: 'loanId', required: true, description: 'Existing loan application ID' })
  getOffers(@Query('loanId') loanId: string) {
    return this.offers.generateOffers(loanId);
  }
}
