import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vehicle } from './vehicle.entity';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { RapidApiService } from '../rapidapi/rapidapi.service';

@Injectable()
export class VehiclesService {
  constructor(
    @InjectRepository(Vehicle) private readonly repo: Repository<Vehicle>,
    private readonly rapidApi: RapidApiService,
  ) {}

  async create(dto: CreateVehicleDto): Promise<Vehicle> {
    const entity = this.repo.create(dto);
    return this.repo.save(entity);
  }

  async findById(id: string): Promise<Vehicle> {
    const v = await this.repo.findOne({ where: { id } });
    if (!v) throw new NotFoundException('Vehicle not found');
    return v;
  }

  async findAll(): Promise<Vehicle[]> {
    return this.repo.find({ order: { createdAt: 'DESC' } });
  }

  async findOrFetchByVin(vin: string): Promise<Vehicle> {
    let v = await this.repo.findOne({ where: { vin } });
    if (v) return v;

    // Try RapidAPI VIN lookup to prefill data
    const data = await this.rapidApi.vinLookup(vin);
    const inferred = this.mapFromRapidApi(data);
    v = this.repo.create({ vin, ...inferred });
    return this.repo.save(v);
  }

  private mapFromRapidApi(data: any): Partial<Vehicle> {
    if (!data) return {};
    // The exact response shape may vary; attempt common fields
    const make = data?.make || data?.manufacturer || data?.WMI?.manufacturer;
    const model = data?.model || data?.Model || data?.vehicle?.model;
    const yearRaw = data?.year || data?.modelYear || data?.vehicle?.year;
    const year = typeof yearRaw === 'string' ? parseInt(yearRaw, 10) : yearRaw;
    return { make, model, year };
  }
}
