import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { ResponseDto } from '../common/dto/response.dto';
import { CreateProductDto } from './dto/create-product.dto';
import { ProductResponseDto } from './dto/product-response.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductService } from './product.service';

@ApiTags('商品管理')
@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Post()
  @ApiOperation({ summary: '创建商品' })
  @ApiCreatedResponse({ type: ResponseDto })
  async create(
    @Body() createProductDto: CreateProductDto,
  ): Promise<ResponseDto<ProductResponseDto>> {
    const data = await this.productService.create(createProductDto);
    return ResponseDto.success(data, '商品创建成功');
  }

  @Get()
  @ApiOperation({ summary: '获取商品列表' })
  @ApiOkResponse({ type: ResponseDto })
  async findAll(): Promise<ResponseDto<ProductResponseDto[]>> {
    const data = await this.productService.findAll();
    return ResponseDto.success(data);
  }

  @Get(':id')
  @ApiOperation({ summary: '获取商品详情' })
  @ApiParam({ name: 'id', description: '商品 ID' })
  @ApiOkResponse({ type: ResponseDto })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ResponseDto<ProductResponseDto>> {
    const data = await this.productService.findOne(id);
    return ResponseDto.success(data);
  }

  @Patch(':id')
  @ApiOperation({ summary: '更新商品' })
  @ApiParam({ name: 'id', description: '商品 ID' })
  @ApiOkResponse({ type: ResponseDto })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateProductDto: UpdateProductDto,
  ): Promise<ResponseDto<ProductResponseDto>> {
    const data = await this.productService.update(id, updateProductDto);
    return ResponseDto.success(data, '商品更新成功');
  }

  @Delete(':id')
  @ApiOperation({ summary: '删除商品（软删除）' })
  @ApiParam({ name: 'id', description: '商品 ID' })
  @ApiOkResponse({ type: ResponseDto })
  async remove(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ResponseDto<null>> {
    await this.productService.remove(id);
    return ResponseDto.success(null, '商品删除成功');
  }
}
