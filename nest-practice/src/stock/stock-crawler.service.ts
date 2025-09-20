import { Injectable } from '@nestjs/common';
import axios from 'axios';
import * as cheerio from 'cheerio';

@Injectable()
export class StockCrawlerService {
    // 네이버 금융 오늘날짜 종가, 전일비(금액->%변환) 가져오는 함수 예시
    async getStockPriceNaver(code: string): Promise<{ closingPrice: number; changeRate: string; dateFormatted: string }> {
        const url = `https://finance.naver.com/item/sise_day.nhn?code=${code}`;

    const { data } = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0' // 네이버 크롤링 차단 회피용
      }
    });

    //this.logger.debug(`원본 데이터: ${data} `);
    const $ = cheerio.load(data);
    console.log(data);

    // 네이버 금융 날짜 포맷 예) ‘2025.09.18’
    const todayRaw = new Date().toISOString().slice(0, 10);
     // yyyy-mm-dd -> yyyy.mm.dd (네이버가 yyyy.mm.dd 형식임)
    const todayFormatted = todayRaw.replace(/-/g, '.');
    
    // 페이지 내 날짜별 시세 테이블 행 찾기 (페이지 첫 행은 최신일자)
    let closingPrice = 0;
    let changeRate = '0.00%'; // 바깥에서 선언하여 초기값 부여
    let dateFormatted = ''; // 포맷팅된 날짜

    // tr > td:nth-child(1) 날짜, td:nth-child(5) 종가, td:nth-child(7) 전일비
    $('table.type2 tbody tr').each((_, element) => {
      const tr = $(element);

      const dateText = tr.find('td:nth-child(1) span').text().trim();
      if (!dateText) return;

      if (dateText === todayFormatted) {
        // 날짜 포맷 변경 (yyyy.mm.dd -> yyyy-mm-dd)
        dateFormatted = dateText.replace(/\./g, '-');

        // 종가 추출, 콤마 제거, 숫자 변환
        const closePriceStr = tr.find('td:nth-child(2) span').text().trim();
        closingPrice = Number(closePriceStr.replace(/,/g, ''));

        // 전일비 금액 추출 (td:nth-child(3) span), 부호 포함
        const upOrDonw = tr.find
        const changeStr = tr.find('span.tah.p11.red02').text().trim();
        const changeAmount = parseInt(changeStr.replace(/[+,]/g, ''), 10);
        const sign = changeStr.includes('-') ? -1 : 1;

        // 전일 종가 계산
        const basePrice = closingPrice - sign * changeAmount;

        // 변동률 계산 및 문자열 조합
        const rate = ((sign * changeAmount) / basePrice) * 100;
        changeRate = (rate >= 0 ? '+' : '') + rate.toFixed(2) + '%';

        return false; // .each 루프 종료
      }
    });

    return {
      closingPrice,
      changeRate,
      dateFormatted,
    };
    }
}