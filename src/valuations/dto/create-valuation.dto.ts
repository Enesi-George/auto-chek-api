import { IsOptional, IsString, IsUUID, IsNumber, Min, Validate, ValidatorConstraint, ValidatorConstraintInterface } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

@ValidatorConstraint({ name: 'AtLeastOneIdentifierValuation', async: false })
class AtLeastOneIdentifierValuationConstraint implements ValidatorConstraintInterface {
  validate(value: any) {
    const hasVehicleId = !!value?.vehicleId;
    const hasVin = typeof value?.vin === 'string' && value.vin.trim().length > 0;
    return hasVehicleId || hasVin;
  }
  defaultMessage(): string {
    return 'Either vehicleId or vin must be provided for valuation (vin cannot be empty).';
  }
}

@Validate(AtLeastOneIdentifierValuationConstraint)
export class CreateValuationDto {
  @ApiPropertyOptional({ description: 'Existing vehicle ID' })
  @IsOptional()
  @IsUUID()
  vehicleId?: string;

  @ApiPropertyOptional({ description: 'VIN to identify or ingest vehicle' })
  @IsOptional()
  @IsString()
  vin?: string;

  @ApiPropertyOptional({ description: 'Override mileage for valuation', minimum: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  mileageOverride?: number;
}
