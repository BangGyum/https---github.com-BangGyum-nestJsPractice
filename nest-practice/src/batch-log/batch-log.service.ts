import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BatchLog } from '../../entities/batch-log.entity';

@Injectable()
export class BatchLogService {
    constructor(
        @InjectRepository(BatchLog)
        private readonly batchLogRepository: Repository<BatchLog>,
    ) {}

    async create(batchLog: Partial<BatchLog>): Promise<BatchLog> {
        const entity = this.batchLogRepository.create(batchLog);
        return this.batchLogRepository.save(entity);
    }

}