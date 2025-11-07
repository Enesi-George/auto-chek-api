import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VehiclesModule } from './vehicles/vehicles.module';
import { ValuationsModule } from './valuations/valuations.module';
import { LoansModule } from './loans/loans.module';
import { OffersModule } from './offers/offers.module';
import { Vehicle } from './vehicles/vehicle.entity';
import { Valuation } from './valuations/valuation.entity';
import { LoanApplication } from './loans/loan-application.entity';
import { RapidApiModule } from './rapidapi/rapidapi.module';
import { SeederService } from './seed/seeder.service';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
    TypeOrmModule.forRoot({
      type: 'sqljs',
      autoSave: false,
      entities: [Vehicle, Valuation, LoanApplication],
      synchronize: true,
      logging: false,
    }),
    // Provide repositories for the seeder
    TypeOrmModule.forFeature([Vehicle, LoanApplication]),
    RapidApiModule,
    VehiclesModule,
    ValuationsModule,
    LoansModule,
    OffersModule,
  ],
  providers: [SeederService],
})
export class AppModule {}
