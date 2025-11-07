import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Vehicle } from '../vehicles/vehicle.entity';
import { LoanStatus } from './loan-status.enum';

@Entity()
export class LoanApplication {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => Vehicle, { eager: true, onDelete: 'SET NULL', nullable: true })
  vehicle?: Vehicle | null;

  @Column('float')
  requestedAmount!: number;

  @Column('int')
  termMonths!: number;

  @Column('float')
  downPayment!: number;

  @Column('float')
  applicantIncome!: number; // monthly income

  @Column('float', { default: 0 })
  applicantMonthlyDebt!: number; // other obligations

  @Column({ type: 'varchar' })
  status!: LoanStatus;

  @Column({ nullable: true })
  reason?: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
