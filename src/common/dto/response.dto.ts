import { ApiProperty } from '@nestjs/swagger';

export class ResponseDto<T = unknown> {
  @ApiProperty({ example: 0, description: '业务状态码，0 表示成功' })
  code: number;

  @ApiProperty({ description: '响应数据' })
  data: T;

  @ApiProperty({ example: 'success', description: '响应消息' })
  message: string;

  constructor(code: number, data: T, message: string) {
    this.code = code;
    this.data = data;
    this.message = message;
  }

  static success<T>(data: T, message = 'success'): ResponseDto<T> {
    return new ResponseDto(0, data, message);
  }

  static error<T = null>(
    message: string,
    code: number,
    data: T = null as T,
  ): ResponseDto<T> {
    return new ResponseDto(code, data, message);
  }
}
