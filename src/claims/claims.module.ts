import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Claim } from './entities/claim.entity.js';
import { User } from '../users/entities/user.entity.js';
import { ItemReport } from '../item-reports/entities/item-report.entity.js';
import { ClaimsController } from './claims.controller.js';
import { ClaimsService } from './claims.service.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Claim,
      User,
      ItemReport,
    ]),
  ],
  controllers: [ClaimsController],
  providers: [ClaimsService],
})
export class ClaimsModule {}