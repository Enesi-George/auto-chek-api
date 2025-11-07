import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LoansService } from '../loans/loans.service';
import { LoanApplication } from '../loans/loan-application.entity';

export interface Offer {
  apr: number; // annual percentage rate
  monthlyPayment: number;
  totalPayable: number;
}

@Injectable()
export class OffersService {
  constructor(
    @InjectRepository(LoanApplication) private readonly loansRepo: Repository<LoanApplication>,
    private readonly loans: LoansService,
  ) {}

  async generateOffers(loanId: string): Promise<Offer[]> {
    const loan = await this.loansRepo.findOne({ where: { id: loanId } });
    if (!loan) throw new NotFoundException('Loan application not found');

    const principal = loan.requestedAmount - loan.downPayment;

    const aprOptions = [0.10, 0.12, 0.14];
    const offers = aprOptions.map((apr) => {
      const monthly = this.loans.estimateMonthlyPayment(principal, loan.termMonths, apr);
      const total = monthly * loan.termMonths;
      return { apr, monthlyPayment: Number(monthly.toFixed(2)), totalPayable: Number(total.toFixed(2)) } as Offer;
    });

    return offers;
  }
}
