import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LoanApplication } from './loan-application.entity';
import { LoansService } from './loans.service';
import { LoansController } from './loans.controller';
import { VehiclesModule } from '../vehicles/vehicles.module';
import { ValuationsModule } from '../valuations/valuations.module';

@Module({
  imports: [TypeOrmModule.forFeature([LoanApplication]), VehiclesModule, ValuationsModule],
  providers: [LoansService],
  controllers: [LoansController],
  exports: [LoansService],
})
export class LoansModule {}
