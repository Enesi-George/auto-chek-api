import { IsEnum, IsOptional, IsString } from 'class-validator';
import { LoanStatus } from '../loan-status.enum';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateLoanStatusDto {
  @ApiProperty({ enum: LoanStatus, description: 'New loan status' })
  @IsEnum(LoanStatus)
  status!: LoanStatus;

  @ApiPropertyOptional({ description: 'Reason for status change' })
  @IsOptional()
  @IsString()
  reason?: string;
}
