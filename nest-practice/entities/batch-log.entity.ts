import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

export enum BatchStatus {
  STARTED = 'STARTED',
  SUCCESS = 'SUCCESS',
  FAILURE = 'FAILURE',
  CANCELED = 'CANCELED',
}

@Entity('batch_log')
export class BatchLog {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 100, comment: '배치 작업명' })
  batchName: string;

  @Column({ type: 'datetime', comment: '배치 시작 시각' })
  startTime: Date;

  @Column({ type: 'datetime', nullable: true, comment: '배치 종료 시각' })
  endTime?: Date;

  @Column({
    type: 'enum',
    enum: BatchStatus,
    comment: '배치 상태',
  })
  status: BatchStatus;

  @Column({ type: 'text', nullable: true, comment: '실행 결과 및 오류 메시지' })
  message?: string;

  @Column({ type: 'varchar', length: 50, nullable: true, comment: '배치 실행자 식별자' })
  executedBy?: string;

  @CreateDateColumn({ type: 'timestamp', comment: '레코드 생성 시각' })
  createdAt: Date;
}
