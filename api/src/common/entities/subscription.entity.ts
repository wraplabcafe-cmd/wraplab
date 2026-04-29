import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { User } from './user.entity';
import { SubscriptionPlan } from './subscription-plan.entity';
import { DeliverySlot } from './delivery-slot.entity';
import { SubscriptionPause } from './subscription-pause.entity';
import { SubscriptionSkip } from './subscription-skip.entity';
import { Order } from './order.entity';

@Entity('subscriptions')
export class Subscription {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  userId: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column('uuid')
  planId: string;

  @ManyToOne(() => SubscriptionPlan)
  @JoinColumn({ name: 'plan_id' })
  plan: SubscriptionPlan;

  @Column({ type: 'varchar', length: 20, default: 'active' })
  status: string;

  @Column({ type: 'timestamptz' })
  startedAt: Date;

  @Column({ type: 'timestamptz' })
  endsAt: Date;

  @Column({ type: 'boolean', default: true })
  autoRenew: boolean;

  @Column({ type: 'uuid', nullable: true })
  deliverySlotId: string | null;

  @ManyToOne(() => DeliverySlot)
  @JoinColumn({ name: 'delivery_slot_id' })
  deliverySlot: DeliverySlot | null;

  /** If set, renewal will use this plan for the next cycle then clear it. */
  @Column({ name: 'pending_plan_id', type: 'uuid', nullable: true })
  pendingPlanId: string | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => SubscriptionPause, (p) => p.subscription)
  pauses: SubscriptionPause[];

  @OneToMany(() => SubscriptionSkip, (s) => s.subscription)
  skips: SubscriptionSkip[];

  @OneToMany(() => Order, (o) => o.subscription)
  orders: Order[];
}
