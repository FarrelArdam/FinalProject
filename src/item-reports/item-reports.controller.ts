import { Controller, Get, Post, Body, Param, Patch, Delete, Query,} from '@nestjs/common';

import { ItemReportsService } from './item-reports.service.js';

import { CreateItemReportDto } from './dto/create-item-report.dto.js';
import { UpdateItemReportDto } from './dto/update-item-report.dto.js';

@Controller('item-reports')
export class ItemReportsController {
  constructor(
    private readonly itemReportsService: ItemReportsService,
  ) {}

  @Post()
  create(@Body() dto: CreateItemReportDto) {
    return this.itemReportsService.create(dto);
  }

  @Get()
  findAll(
    @Query('type') type?: string,
    @Query('search') search?: string,
  ) {
    return this.itemReportsService.findAll(type, search);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.itemReportsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateItemReportDto,
  ) {
    return this.itemReportsService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.itemReportsService.remove(id);
  }
}