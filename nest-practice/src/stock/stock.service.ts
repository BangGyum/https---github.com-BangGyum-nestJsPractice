import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StockData } from '../../entities/StockData';

@Injectable()
export class StockService {
  constructor(
    @InjectRepository(StockData)  // 이것이 없으면 주입 실패
    private readonly stockRepository: Repository<StockData>,
  ) {}

  // 서비스 메소드 예시
  async findByCode(code: string) {
    return this.stockRepository.find({
      where: { stock_code: code },
      order: { trade_date: 'DESC' },
      take: 10,
    });
  }
}
