import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CommonCode } from './common-code.entity';
import { CommonCodeService } from './common-code.service';
import { CommonCodeController } from './common-code.controller';

@Module({
  imports: [TypeOrmModule.forFeature([CommonCode])],
  providers: [CommonCodeService],
  controllers: [CommonCodeController],
  exports: [CommonCodeService],
})
export class CommonCodeModule {}
