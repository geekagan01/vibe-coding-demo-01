import { ApiProperty } from '@nestjs/swagger';

export class UserResponseDto {
  @ApiProperty({ example: 1, description: '用户 ID' })
  id: number;

  @ApiProperty({ example: 'johndoe', description: '用户名' })
  username: string;

  @ApiProperty({ example: 'john@example.com', description: '邮箱' })
  email: string;

  @ApiProperty({ example: '2026-07-13T12:00:00.000Z', description: '创建时间' })
  createdAt: Date;
}
