import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ProductResponseDto {
  @ApiProperty({ example: 1, description: '商品 ID' })
  id: number;

  @ApiProperty({ example: 'iPhone 17', description: '商品名称' })
  name: string;

  @ApiPropertyOptional({ example: '最新款手机', description: '商品描述' })
  description: string | null;

  @ApiProperty({ example: 999.99, description: '价格' })
  price: number;

  @ApiProperty({ example: 100, description: '库存' })
  stock: number;

  @ApiProperty({
    example: '2026-07-14T12:00:00.000Z',
    description: '创建时间',
  })
  createdAt: Date;
}
