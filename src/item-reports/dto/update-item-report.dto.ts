import {
  IsString,
  IsOptional,
  IsEnum,
  IsDateString,
  IsInt,
  IsUrl,
  MaxLength,
} from 'class-validator';

import {
  ReportType,
  ReportStatus,
} from '../entities/item-report.entity.js';

export class UpdateItemReportDto {
  @IsOptional()
  @IsString()
  @MaxLength(100)
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsEnum(ReportType)
  type?: ReportType;

  @IsOptional()
  @IsString()
  @MaxLength(150)
  location?: string;

  @IsOptional()
  @IsDateString()
  reportDate?: string;

  @IsOptional()
  @IsInt()
  categoryId?: number;

  @IsOptional()
  @IsEnum(ReportStatus)
  status?: ReportStatus;

  @IsOptional()
  @IsUrl()
  imageUrl?: string;
}