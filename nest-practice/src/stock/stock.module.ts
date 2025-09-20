// src/stock/stock.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StockData } from '../../entities/StockData';
import { StockService } from './stock.service';
import { StockController } from './stock.controller';
import { StockCrawlerService } from './stock-crawler.service';

@Module({
  imports: [TypeOrmModule.forFeature([StockData])],  // 엔티티 등록 필수
  providers: [StockService,StockCrawlerService],
  controllers: [StockController],
  exports: [StockService,StockCrawlerService],
})
export class StockModule {}
