import { Test, TestingModule } from '@nestjs/testing';
import { BatchLogController } from './batch-log.controller';

describe('BatchLogController', () => {
  let controller: BatchLogController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BatchLogController],
    }).compile();

    controller = module.get<BatchLogController>(BatchLogController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
