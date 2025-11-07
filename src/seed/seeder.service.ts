import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vehicle } from '../vehicles/vehicle.entity';
import { LoanApplication } from '../loans/loan-application.entity';
import { LoanStatus } from '../loans/loan-status.enum';

@Injectable()
export class SeederService implements OnModuleInit {
  private readonly logger = new Logger(SeederService.name);
  constructor(
    @InjectRepository(Vehicle) private readonly vehicleRepo: Repository<Vehicle>,
    @InjectRepository(LoanApplication) private readonly loanRepo: Repository<LoanApplication>,
  ) {}

  async onModuleInit() {
    if (process.env.SEED !== 'true') return;
    this.logger.log('Seeding sample data...');
    await this.seed();
    this.logger.log('Seeding completed.');
  }

  private async seed() {
    const v1 = this.vehicleRepo.create({ vin: '5FRYD4H66GB592800', make: 'Acura', model: 'MDX', year: 2016, mileage: 75000 });
    await this.vehicleRepo.save(v1);

    const app = this.loanRepo.create({
      vehicle: v1,
      requestedAmount: 20000,
      termMonths: 60,
      downPayment: 2000,
      applicantIncome: 4500,
      applicantMonthlyDebt: 500,
      status: LoanStatus.SUBMITTED,
    });
    await this.loanRepo.save(app);
  }
}
