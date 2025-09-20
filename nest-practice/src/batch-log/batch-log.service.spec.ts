import { Test, TestingModule } from '@nestjs/testing';
import { BatchLogService } from './batch-log.service';

describe('BatchLogService', () => {
  let service: BatchLogService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BatchLogService],
    }).compile();

    service = module.get<BatchLogService>(BatchLogService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
