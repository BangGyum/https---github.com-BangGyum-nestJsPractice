import { Controller } from '@nestjs/common';
import { Body, Post } from '@nestjs/common';
import { BatchLogService } from './batch-log.service';
import { BatchLog } from '../../entities/batch-log.entity';
import { ApiTags } from '@nestjs/swagger';

@Controller('batch-log')
@ApiTags('배치로그 API')
export class BatchLogController {
    constructor(private readonly batchLogService: BatchLogService) {}

    @Post()
    insertAfter(@Body() batchLog : Partial<BatchLog>): Promise<BatchLog> {
        return this.batchLogService.create(batchLog);
    }
}

