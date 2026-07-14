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
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserResponseDto } from './dto/user-response.dto';
import { UserService } from './user.service';

@ApiTags('用户管理')
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @ApiOperation({ summary: '创建用户' })
  @ApiCreatedResponse({ type: ResponseDto })
  async create(
    @Body() createUserDto: CreateUserDto,
  ): Promise<ResponseDto<UserResponseDto>> {
    const data = await this.userService.create(createUserDto);
    return ResponseDto.success(data, '用户创建成功');
  }

  @Get()
  @ApiOperation({ summary: '获取用户列表' })
  @ApiOkResponse({ type: ResponseDto })
  async findAll(): Promise<ResponseDto<UserResponseDto[]>> {
    const data = await this.userService.findAll();
    return ResponseDto.success(data);
  }

  @Get(':id')
  @ApiOperation({ summary: '获取用户详情' })
  @ApiParam({ name: 'id', description: '用户 ID' })
  @ApiOkResponse({ type: ResponseDto })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ResponseDto<UserResponseDto>> {
    const data = await this.userService.findOne(id);
    return ResponseDto.success(data);
  }

  @Patch(':id')
  @ApiOperation({ summary: '更新用户' })
  @ApiParam({ name: 'id', description: '用户 ID' })
  @ApiOkResponse({ type: ResponseDto })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
  ): Promise<ResponseDto<UserResponseDto>> {
    const data = await this.userService.update(id, updateUserDto);
    return ResponseDto.success(data, '用户更新成功');
  }

  @Delete(':id')
  @ApiOperation({ summary: '删除用户（软删除）' })
  @ApiParam({ name: 'id', description: '用户 ID' })
  @ApiOkResponse({ type: ResponseDto })
  async remove(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ResponseDto<null>> {
    await this.userService.remove(id);
    return ResponseDto.success(null, '用户删除成功');
  }
}
