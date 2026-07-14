import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'iPhone 17', description: '商品名称' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiPropertyOptional({ example: '最新款手机', description: '商品描述' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 999.99, description: '价格（不能为负数）' })
  @IsNumber()
  @Min(0)
  price: number;

  @ApiProperty({ example: 100, description: '库存（不能小于 0）' })
  @IsInt()
  @Min(0)
  stock: number;
}
