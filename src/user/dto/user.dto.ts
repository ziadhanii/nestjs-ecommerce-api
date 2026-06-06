import { Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class UserDto {
  @Expose()
  @ApiProperty({
    example: '6852c7b4f56e123456789abc',
  })
  id: string;

  @Expose()
  @ApiProperty({
    example: 'Ziad Hany',
  })
  name: string;

  @Expose()
  @ApiProperty({
    example: 'ziadhani64@gmail.com',
  })
  email: string;

  @Expose()
  @ApiProperty({
    example: 'admin',
  })
  role: string;

  @Expose()
  @ApiProperty({
    example: true,
  })
  active: boolean;

  @Expose()
  @ApiProperty({
    example: false,
  })
  isEmailVerified: boolean;

  @Expose()
  @ApiProperty({
    example: '2026-06-05T22:57:34.751Z',
  })
  createdAt: Date;

  @Expose()
  @ApiProperty({
    example: '2026-06-06T00:15:00.000Z',
  })
  updatedAt: Date;
}
