import {
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Min,
  Validate,
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

@ValidatorConstraint({ name: 'EitherVinOrVehicleId', async: false })
class EitherVinOrVehicleIdConstraint implements ValidatorConstraintInterface {
  validate(_: any, args: ValidationArguments) {
    const obj = args.object as any;
    return !!(obj.vin || obj.vehicleId);
  }

  defaultMessage() {
    return 'You must provide either a VIN or a vehicleId';
  }
}

export class CreateLoanDto {
  @ApiPropertyOptional({ description: 'Existing vehicle ID' })
  @IsOptional()
  @IsUUID()
  vehicleId?: string;

  @ApiPropertyOptional({ description: 'VIN to identify or ingest vehicle' })
  @IsOptional()
  @IsString()
  vin?: string;

  @ApiProperty({ description: 'Requested loan amount', minimum: 1000 })
  @IsNumber()
  @Min(1000)
  requestedAmount!: number;

  @ApiProperty({ description: 'Loan term in months', minimum: 6 })
  @IsNumber()
  @Min(6)
  termMonths!: number;

  @ApiProperty({ description: 'Down payment amount', minimum: 0 })
  @IsNumber()
  @Min(0)
  downPayment!: number;

  @ApiProperty({ description: 'Applicant monthly income', minimum: 0 })
  @IsNumber()
  @Min(0)
  applicantIncome!: number;

  @ApiProperty({ description: 'Applicant other monthly debt', minimum: 0 })
  @IsNumber()
  @Min(0)
  applicantMonthlyDebt!: number;


  @Validate(EitherVinOrVehicleIdConstraint)
  validateEitherVinOrVehicleId!: boolean;
}
