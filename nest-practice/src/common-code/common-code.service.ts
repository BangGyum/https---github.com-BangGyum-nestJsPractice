import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindManyOptions } from 'typeorm';
import { CommonCode } from './common-code.entity';


@Injectable() //service가 DI 대상임을 명시
export class CommonCodeService {
  constructor(
    @InjectRepository(CommonCode)
    private readonly commonCodeRepository: Repository<CommonCode>,
  ) {}

  async create(commonCode: Partial<CommonCode>): Promise<CommonCode> {
    const entity = this.commonCodeRepository.create(commonCode);
    return this.commonCodeRepository.save(entity);
  }

  async update(code: string, updateData: Partial<CommonCode>): Promise<CommonCode> {
    await this.commonCodeRepository.update(code, updateData);
    return this.commonCodeRepository.findOneByOrFail({ code });
  }

  async delete(code: string): Promise<void> {
    await this.commonCodeRepository.delete(code);
  }

  async findAll(): Promise<CommonCode[]> {
    return this.commonCodeRepository.find();
  }

  async findOne(code: string): Promise<CommonCode> {
    return this.commonCodeRepository.findOneByOrFail({ code });
  }

  async findWithPagination(
    page = 1,
    limit = 10,
  ): Promise<{ data: CommonCode[]; total: number }> {
    const skip = (page - 1) * limit;
    const [data, total] = await this.commonCodeRepository.findAndCount({
      skip,
      take: limit,
      order: { sort_order: 'ASC', code: 'ASC' },
    } as FindManyOptions<CommonCode>);

    // 전체 행수와 현재 페이지 위치를 감안하여 row_num 계산
    const dataWithRowNum = data.map((item, index) => ({
        ...item,
        row_num: total - (skip + index),
    }));

    return { data : dataWithRowNum, total };
  }

  async findWithUseYn(useYn: string): Promise<CommonCode[]> {
  return this.commonCodeRepository.find({
    where: { use_yn: useYn },
    order: { sort_order: 'ASC', code: 'ASC' },
  });
}
}
