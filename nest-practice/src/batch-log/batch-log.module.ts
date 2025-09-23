import { Module } from '@nestjs/common';
import { BatchLogService } from './batch-log.service';
import { BatchLogController } from './batch-log.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BatchLog } from '../../entities/batch-log.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([BatchLog])  // BatchLog 엔티티를 TypeORM 모듈에 등록
  ],
  providers: [BatchLogService],
  controllers: [BatchLogController],
  exports : [BatchLogService],
})
export class BatchLogModule {}
