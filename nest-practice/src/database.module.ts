// src/app.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StockData } from '../entities/StockData';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: +process.env.DB_PORT! || 3306,
      username: process.env.DB_USER || 'root',
      password: process.env.DB_PASS || '9054',
      database: process.env.DB_NAME || 'PAUL',
      entities: [StockData],
      synchronize: false,   // 운영환경: false, 개발환경: true
    }),
    TypeOrmModule.forFeature([StockData]),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
