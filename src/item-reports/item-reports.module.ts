import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ItemReport } from './entities/item-report.entity.js';
import { User } from '../users/entities/user.entity.js';
import { Category } from '../categories/entities/category.entity.js';

import { ItemReportsController } from './item-reports.controller.js';
import { ItemReportsService } from './item-reports.service.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ItemReport,
      User,
      Category,
    ]),
  ],
  controllers: [ItemReportsController],
  providers: [ItemReportsService],
})
export class ItemReportsModule {}