import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'johndoe', description: '用户名' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  username: string;

  @ApiProperty({ example: 'john@example.com', description: '邮箱（唯一）' })
  @IsEmail()
  @IsNotEmpty()
  @MaxLength(100)
  email: string;
}
