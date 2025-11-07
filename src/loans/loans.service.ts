import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LoanApplication } from './loan-application.entity';
import { CreateLoanDto } from './dto/create-loan.dto';
import { UpdateLoanStatusDto } from './dto/update-loan-status.dto';
import { VehiclesService } from '../vehicles/vehicles.service';
import { ValuationsService } from '../valuations/valuations.service';
import { LoanStatus } from './loan-status.enum';

@Injectable()
export class LoansService {
  constructor(
    @InjectRepository(LoanApplication) private readonly repo: Repository<LoanApplication>,
    private readonly vehicles: VehiclesService,
    private readonly valuations: ValuationsService,
  ) {}

  async create(dto: CreateLoanDto): Promise<LoanApplication> {
    const vehicle = dto.vehicleId
      ? await this.vehicles.findById(dto.vehicleId)
      : dto.vin
      ? await this.vehicles.findOrFetchByVin(dto.vin)
      : undefined;

    // Get a valuation to compute LTV
    const valuation = vehicle
      ? await this.valuations.create({ vehicleId: vehicle.id })
      : undefined;

    const financedAmount = dto.requestedAmount - dto.downPayment;
    const ltv = valuation ? financedAmount / valuation.estimatedValue : 0.9; // assume borderline if unknown

    //Assumed the annual percentage rage(APR) at 14%
    const dti = (dto.applicantMonthlyDebt + this.estimateMonthlyPayment(financedAmount, dto.termMonths, 0.14)) / dto.applicantIncome;

    // Basic eligibility criteria
    // - LTV <= 0.9 //Loan To Vehicle
    // - DTI <= 0.4 //Debt To Vehicle
    const eligible = ltv <= 0.9 && dti <= 0.4;

    const app = this.repo.create({
      vehicle,
      requestedAmount: dto.requestedAmount,
      termMonths: dto.termMonths,
      downPayment: dto.downPayment,
      applicantIncome: dto.applicantIncome,
      applicantMonthlyDebt: dto.applicantMonthlyDebt,
      status: eligible ? LoanStatus.APPROVED : LoanStatus.REJECTED,
      reason: eligible ? undefined : `Ineligible: LTV=${ltv.toFixed(2)}, DTI=${dti.toFixed(2)}`,
    });

    return this.repo.save(app);
  }

  async getStatus(id: string) {
    const app = await this.repo.findOne({ where: { id } });
    if (!app) throw new NotFoundException('Loan application not found');
    return { id: app.id, status: app.status, reason: app.reason };
  }

  async updateStatus(id: string, dto: UpdateLoanStatusDto) {
    const app = await this.repo.findOne({ where: { id } });
    if (!app) throw new NotFoundException('Loan application not found');
    app.status = dto.status;
    app.reason = dto.reason;
    return this.repo.save(app);
  }

  //estimated monthly payment
  estimateMonthlyPayment(principal: number, termMonths: number, apr: number): number {
    const monthlyRate = apr / 12;
    if (monthlyRate === 0) return principal / termMonths;
    const monthPay = (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -termMonths));
    return monthPay;
  }
}
