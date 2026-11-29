import { Test, TestingModule } from '@nestjs/testing';
import { ItemReportsController } from './item-reports.controller.js';

describe('ItemReportsController', () => {
  let controller: ItemReportsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ItemReportsController],
    }).compile();

    controller = module.get<ItemReportsController>(ItemReportsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
