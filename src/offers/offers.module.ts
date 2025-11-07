import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OffersController } from './offers.controller';
import { OffersService } from './offers.service';
import { LoanApplication } from '../loans/loan-application.entity';
import { LoansModule } from '../loans/loans.module';

@Module({
  imports: [TypeOrmModule.forFeature([LoanApplication]), LoansModule],
  controllers: [OffersController],
  providers: [OffersService],
})
export class OffersModule {}
