import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
  Relation,
} from 'typeorm';

import { ItemReport } from '../../item-reports/entities/item-report.entity.js';
import { Claim } from '../../claims/entities/claim.entity.js';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100 })
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @OneToMany(() => ItemReport, (report) => report.user)
  reports: Relation<ItemReport>[];

  @OneToMany(() => Claim, (claim) => claim.user)
  claims: Relation<Claim>[];
}