import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateUserDto {
  @ApiPropertyOptional({ example: 'johndoe', description: '用户名' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  username?: string;

  @ApiPropertyOptional({
    example: 'john@example.com',
    description: '邮箱（唯一）',
  })
  @IsOptional()
  @IsEmail()
  @MaxLength(100)
  email?: string;
}
