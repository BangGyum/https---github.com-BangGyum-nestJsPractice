// src/stock/stock.controller.ts
import { Controller, Get, Param } from '@nestjs/common';
import { StockService } from './stock.service';

@Controller('stocks')
export class StockController {
  constructor(private readonly svc: StockService) {}

  @Get(':code')
  getByCode(@Param('code') code: string) {
    return this.svc.findByCode(code);
  }
}