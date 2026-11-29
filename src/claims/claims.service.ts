import { Injectable, NotFoundException, BadRequestException,} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Claim, ClaimStatus } from './entities/claim.entity.js';
import { User } from '../users/entities/user.entity.js';
import { ItemReport, ReportType, ReportStatus,} from '../item-reports/entities/item-report.entity.js';
import { CreateClaimDto } from './dto/create-claim.dto.js';
import { UpdateClaimDto } from './dto/update-claim.dto.js';

@Injectable()
export class ClaimsService {
  constructor(
    @InjectRepository(Claim)
    private readonly claimRepository: Repository<Claim>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(ItemReport)
    private readonly reportRepository: Repository<ItemReport>,
  ) {}

  async create(dto: CreateClaimDto) {
    const user = await this.userRepository.findOne({
      where: { id: dto.userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const report = await this.reportRepository.findOne({
      where: { id: dto.reportId },
      relations: { user: true },
    });

    if (!report) {
      throw new NotFoundException('Report not found');
    }

    if (report.type !== ReportType.FOUND) {
      throw new BadRequestException(
        'Claims can only be submitted for found items',
      );
    }

    if (report.status !== ReportStatus.ACTIVE) {
      throw new BadRequestException('This report is not available for claims');
    }

    if (report.user.id === user.id) {
      throw new BadRequestException('You cannot claim your own report');
    }

    const existingClaim = await this.claimRepository.findOne({
      where: {
        user: { id: user.id },
        report: { id: report.id },
        status: ClaimStatus.PENDING,
      },
    });

    if (existingClaim) {
      throw new BadRequestException('You already have a pending claim');
    }

    const claim = this.claimRepository.create({
      message: dto.message,
      user,
      report,
    });

    return this.claimRepository.save(claim);
  }

  async findAll() {
    return this.claimRepository.find({
      relations: {
        user: true,
        report: true,
      },
      order: {
        createdAt: 'DESC',
      },
    });
  }

  async findOne(id: string) {
    const claim = await this.claimRepository.findOne({
      where: { id },
      relations: {
        user: true,
        report: true,
      },
    });

    if (!claim) {
      throw new NotFoundException('Claim not found');
    }

    return claim;
  }

  async update(id: string, dto: UpdateClaimDto) {
    const claim = await this.findOne(id);

    if (claim.status !== ClaimStatus.PENDING) {
      throw new BadRequestException('Only pending claims can be updated');
    }

    if (dto.status === ClaimStatus.APPROVED) {
      const report = await this.reportRepository.findOne({
        where: { id: claim.report.id },
      });

      if (!report) {
        throw new NotFoundException('Report not found');
      }

      report.status = ReportStatus.RESOLVED;

      await this.reportRepository.save(report);
    }

    Object.assign(claim, dto);

    return this.claimRepository.save(claim);
  }

  async remove(id: string) {
    const claim = await this.findOne(id);

    await this.claimRepository.remove(claim);

    return {
      message: 'Claim deleted successfully',
    };
  }
}
