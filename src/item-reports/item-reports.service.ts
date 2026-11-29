import { Injectable, NotFoundException, BadRequestException,} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ItemReport } from './entities/item-report.entity.js';
import { User } from '../users/entities/user.entity.js';
import { Category } from '../categories/entities/category.entity.js';

import { CreateItemReportDto } from './dto/create-item-report.dto.js';
import { UpdateItemReportDto } from './dto/update-item-report.dto.js';

@Injectable()
export class ItemReportsService {
  constructor(
    @InjectRepository(ItemReport)
    private readonly reportRepository: Repository<ItemReport>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  async create(dto: CreateItemReportDto) {
    const user = await this.userRepository.findOne({
      where: { id: dto.userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const category = await this.categoryRepository.findOne({
      where: { id: dto.categoryId },
    });

    if (!category) {
      throw new NotFoundException('Category not found');
    }

    const report = this.reportRepository.create({
      title: dto.title,
      description: dto.description,
      type: dto.type,
      location: dto.location,
      reportDate: dto.reportDate,
      imageUrl: dto.imageUrl ?? null,
      user,
      category,
    });

    return this.reportRepository.save(report);
  }

  async findAll(type?: string, search?: string) {
    const query = this.reportRepository
      .createQueryBuilder('report')
      .leftJoinAndSelect('report.user', 'user')
      .leftJoinAndSelect('report.category', 'category');

    if (type) {
      query.andWhere('report.type = :type', { type });
    }

    if (search) {
      query.andWhere(
        'report.title ILIKE :search',
        { search: `%${search}%` },
      );
    }

    query.orderBy('report.createdAt', 'DESC');

    return query.getMany();
  }

  async findOne(id: string) {
    const report = await this.reportRepository.findOne({
      where: { id },
      relations: {
        user: true,
        category: true,
        claims: {
          user: true,
        },
      },
    });

    if (!report) {
      throw new NotFoundException('Report not found');
    }

    return report;
  }

  async update(id: string, dto: UpdateItemReportDto) {
    const report = await this.findOne(id);

    if (dto.categoryId) {
      const category = await this.categoryRepository.findOne({
        where: { id: dto.categoryId },
      });

      if (!category) {
        throw new NotFoundException('Category not found');
      }

      report.category = category;
    }

    Object.assign(report, {
      ...dto,
      category: report.category,
    });

    return this.reportRepository.save(report);
  }

  async remove(id: string) {
    const report = await this.findOne(id);

    await this.reportRepository.remove(report);

    return {
      message: 'Report deleted successfully',
    };
  }
}