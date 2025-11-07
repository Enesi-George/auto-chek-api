import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Valuation } from './valuation.entity';
import { CreateValuationDto } from './dto/create-valuation.dto';
import { VehiclesService } from '../vehicles/vehicles.service';

@Injectable()
export class ValuationsService {
  constructor(
    @InjectRepository(Valuation) private readonly repo: Repository<Valuation>,
    private readonly vehicles: VehiclesService,
  ) {}

  async create(dto: CreateValuationDto): Promise<Valuation> {
    const vehicle = dto.vehicleId
      ? await this.vehicles.findById(dto.vehicleId)
      : dto.vin
      ? await this.vehicles.findOrFetchByVin(dto.vin)
      : null;

    if (!vehicle) throw new NotFoundException('Vehicle not specified');

    const mileage = dto.mileageOverride ?? vehicle.mileage ?? 60000;
    const year = vehicle.year ?? 2015;
    const age = Math.max(0, new Date().getFullYear() - year);

    // Simple simulated valuation: base 30,000, -7% per year age, -$0.05 per mile.
    const base = 30000;
    const depreciation = base * 0.07 * age;
    const mileagePenalty = mileage * 0.05;
    const estimated = Math.max(1000, Math.round((base - depreciation - mileagePenalty) / 10) * 10);

    const valuation = this.repo.create({
      vehicle,
      estimatedValue: estimated,
      methodology: 'Simulated valuation: base=30000, -7%/year, -$0.05/mile',
    });

    return this.repo.save(valuation);
  }
}
