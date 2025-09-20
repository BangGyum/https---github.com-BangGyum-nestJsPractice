// entities/StockData.ts
// entities는 TypeORM에서 테이블과 1:1 매핑되는 entity 클래스 파일들을 모아두는 폴더
import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity('stock_data')
export class StockData {
  @PrimaryColumn({ type: 'varchar', length: 20 })
  stock_code!: string;

  @PrimaryColumn({ type: 'date' })
  trade_date!: string;

  @Column({ type: 'varchar', length: 100 })
  stock_name!: string;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  current_price!: number;

  @Column({ type: 'varchar', length: 10 })
  change_rate!: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  per!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  pbr!: number;

  @Column({ type: 'bigint' })
  foreign_buy_volume!: number;

  @Column({ type: 'bigint' })
  institution_buy_volume!: number;
}
