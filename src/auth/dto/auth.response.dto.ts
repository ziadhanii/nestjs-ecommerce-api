import { ApiProperty } from '@nestjs/swagger';

export class AuthResponseDto {
  @ApiProperty({
    example: '6852c7b4f56e123456789abc',
  })
  id: string;

  @ApiProperty({
    example: 'Ziad Hany',
  })
  name: string;

  @ApiProperty({
    example: 'ziadhani64@gmail.com',
  })
  email: string;

  @ApiProperty({
    example:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2YTIzNTVmNDk3MDgyZTgxYTc0NzhhYzkiLCJlbWFpbCI6InppYWRoYW5pNjRAZ21haWwuY29tIiwicm9sZXMiOlsiYWRtaW4iXSwiaWF0IjoxNzgwNzAxMDYzLCJleHAiOjE3ODA3MDQ2NjMsImF1ZCI6Im5lc3Rqcy1lY29tbWVyY2UtY2xpZW50IiwiaXNzIjoibmVzdGpzLWVjb21tZXJjZS1hcGkifQ.tx6dYxuRJqqOH5rrFct75Qf6s7IKa3GKEbF-x2sXNPQ',
  })
  accessToken: string;
}
