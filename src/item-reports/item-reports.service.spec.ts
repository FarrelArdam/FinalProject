import { Test, TestingModule } from '@nestjs/testing';
import { ItemReportsService } from './item-reports.service.js';

describe('ItemReportsService', () => {
  let service: ItemReportsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ItemReportsService],
    }).compile();

    service = module.get<ItemReportsService>(ItemReportsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
