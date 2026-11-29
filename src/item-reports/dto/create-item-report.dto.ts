import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsDateString,
  IsInt,
  IsOptional,
  IsUrl,
  MaxLength,
} from 'class-validator';

import { ReportType } from '../entities/item-report.entity.js';

export class CreateItemReportDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsEnum(ReportType)
  type: ReportType;

  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  location: string;

  @IsDateString()
  reportDate: string;

  @IsInt()
  categoryId: number;

  @IsString()
  @IsNotEmpty()
  userId: string;

  @IsOptional()
  @IsUrl()
  imageUrl?: string;
}