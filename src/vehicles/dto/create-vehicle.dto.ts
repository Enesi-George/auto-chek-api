import { IsInt, IsOptional, IsString, Length, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateVehicleDto {
  @ApiProperty({ description: 'Vehicle Identification Number', minLength: 11, maxLength: 17 })
  @IsString()
  @Length(11, 17)
  vin!: string;

  @ApiPropertyOptional({ description: 'Vehicle make/manufacturer' })
  @IsOptional()
  @IsString()
  make?: string;

  @ApiPropertyOptional({ description: 'Vehicle model' })
  @IsOptional()
  @IsString()
  model?: string;

  @ApiPropertyOptional({ description: 'Model year', minimum: 1900 })
  @IsOptional()
  @IsInt()
  @Min(1900)
  year?: number;

  @ApiPropertyOptional({ description: 'Odometer mileage', minimum: 0 })
  @IsOptional()
  @IsInt()
  @Min(0)
  mileage?: number;
}
