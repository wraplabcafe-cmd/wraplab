import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from './user.entity';

@Entity('diet_logs')
export class DietLog {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  userId: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ type: 'date' })
  logDate: string;

  @Column({ type: 'int', nullable: true })
  calories: number | null;

  @Column({ type: 'decimal', precision: 6, scale: 2, nullable: true })
  proteinG: string | null;

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  weightKg: string | null;

  @Column({ type: 'text', nullable: true })
  notes: string | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
