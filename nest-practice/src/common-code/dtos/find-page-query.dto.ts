import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsOptional } from "class-validator";

export class FindPageQueryDto {
    @ApiProperty({
      required: true,
      description: '페이지 번호',  
    })
    @IsNumber()
    page: number;

    @ApiProperty({
      required: true,
      description: '페이지당 데이터 수 (10, 30, 50, 100 중 하나)'
    })
    //@IsOptional()
    @IsNumber()
    limit: number;
}