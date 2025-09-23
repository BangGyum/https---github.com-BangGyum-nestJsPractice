import { Injectable, Logger } from '@nestjs/common';
import { Interval, Cron } from '@nestjs/schedule';
import { CommonCodeService } from '../common-code/common-code.service';
import { StockCrawlerService } from './stock-crawler.service';
import { BatchLogService } from '../batch-log/batch-log.service';
import { BatchStatus, BatchLog } from '../../entities/batch-log.entity';

@Injectable()
export class StockBatchService {
  private readonly logger = new Logger(StockBatchService.name);
  constructor(
    private readonly commonCodeService: CommonCodeService,
    private readonly stockCrawlerService: StockCrawlerService,
    private readonly batchLogService: BatchLogService,
  ) {}


  @Interval(100000)
  async handleStockCrawling() {
    this.logger.debug('10분마다 공통코드 크롤링 시작');
    
    let logData: Partial<BatchLog> = {
      batchName: 'Stock Crawling Job',
      startTime: new Date(),
      status: BatchStatus.SUCCESS,
      executedBy: 'system',
    };

    // 1) 사용중인 코드 조회
    const codes = await this.commonCodeService.findWithUseYn('Y');

    // 2) 각 코드별 크롤링 반복 (병렬처리 가능)
    for (const codeObj of codes) {
      const code = codeObj.code;
      logData.message = `${code} 크롤링 완료`;
      try {
          const result = await this.stockCrawlerService.getStockPriceNaver(code);
          this.logger.debug(`크롤링 완료: ${code} - ${JSON.stringify(result)}`);
        // TODO: DB 저장 또는 처리 로직 삽입
        this.commonCodeService.update(code, { description: `종가:${result.closingPrice}, 전일비:${result.changeRate}, 날짜:${result.dateFormatted}` });
        
      } catch (err) {
        
        this.logger.error(`크롤링 실패: ${code}`, err);
        logData.status = BatchStatus.FAILURE;
      } finally {
        logData.endTime = new Date();
        await this.batchLogService.create(logData);
      }
    }
  }

}



