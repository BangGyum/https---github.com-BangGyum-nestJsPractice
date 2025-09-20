import { Controller, Get, Post, Put, Delete, Body, Param, Query, ParseIntPipe } from '@nestjs/common';
import { CommonCodeService } from './common-code.service';
import { CommonCode } from './common-code.entity';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { FindPageQueryDto } from './dtos/find-page-query.dto';

@Controller('common-codes')
@ApiTags('공통코드 API')
export class CommonCodeController {
  constructor(private readonly commonCodeService: CommonCodeService) {}

  @Get()
  async findPage(
    @Query() query: FindPageQueryDto
  ) {
    let { page, limit } = query;
    console.log(page, limit);
    if (![10, 30, 50, 100].includes(limit)) {
      limit = 10;
    }
    return this.commonCodeService.findWithPagination(page, limit);
  }

  @Get(':code')
  findOne(@Param('code') code: string): Promise<CommonCode> {
    return this.commonCodeService.findOne(code);
  }

  @Post()
  create(@Body() commonCode: Partial<CommonCode>): Promise<CommonCode> {
    return this.commonCodeService.create(commonCode);
  }

  @Put(':code')
  update(
    @Param('code') code: string,
    @Body() updateData: Partial<CommonCode>,
  ): Promise<CommonCode> {
    // use_yn 포함 수정 가능
    return this.commonCodeService.update(code, updateData);
  }

  @Delete(':code')
  remove(@Param('code') code: string): Promise<void> {
    return this.commonCodeService.delete(code);
  }
}
