// src/app.module.ts
import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StockData } from '../entities/StockData';
import { StockModule } from './stock/stock.module';
import { StockBatchService } from './stock/stock.batch'; 
import { CommonCodeModule } from './common-code/common-code.module';
import { CommonCode } from './common-code/common-code.entity';
import { BatchLogModule } from './batch-log/batch-log.module';
import { StockCrawlerService } from './stock/stock-crawler.service';

@Module({
  imports: [
    ScheduleModule.forRoot(), 
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: +process.env.DB_PORT! || 3307,
      username: process.env.DB_USER || 'root',
      password: process.env.DB_PASS || '9054',
      database: process.env.DB_NAME || 'PAUL',
      entities: [StockData, CommonCode],
      synchronize: false,  // 개발환경 시 true 가능
    }),
    StockModule,
    CommonCodeModule,
    BatchLogModule,
  ],
  providers: [StockBatchService,StockCrawlerService],
  exports: [StockCrawlerService],
})

export class AppModule {}

