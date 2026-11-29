import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToMany, JoinColumn, type Relation, } from 'typeorm';

import { User } from '../../users/entities/user.entity.js';
import { Category } from '../../categories/entities/category.entity.js';
import { Claim } from '../../claims/entities/claim.entity.js';

export enum ReportType {
  LOST = 'LOST',
  FOUND = 'FOUND',
}

export enum ReportStatus {
  ACTIVE = 'ACTIVE',
  CLAIMED = 'CLAIMED',
  RESOLVED = 'RESOLVED',
}

@Entity('item_reports')
export class ItemReport {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100 })
  title: string;

  @Column('text')
  description: string;

  @Column({
    type: 'enum',
    enum: ReportType,
  })
  type: ReportType;

  @Column({ length: 150 })
  location: string;

  @Column({ type: 'date', name: 'report_date' })
  reportDate: string;

  @Column({
    type: 'enum',
    enum: ReportStatus,
    default: ReportStatus.ACTIVE,
  })
  status: ReportStatus;

@Column({
  type: 'varchar',
  length: 500,
  nullable: true,
})
imageUrl: string | null;

  @ManyToOne(() => User, (user) => user.reports, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'user_id' })
  user: Relation<User>;

  @ManyToOne(() => Category, (category) => category.reports, {
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'category_id' })
  category: Category;

  @OneToMany(() => Claim, (claim) => claim.report)
  claims: Relation<Claim>[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}