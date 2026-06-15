import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, Length, MinLength } from 'class-validator';
import { i18nValidationMessage } from 'nestjs-i18n';

export class ResetPasswordDto {
  @ApiProperty({
    example: 'ahmed@example.com',
    format: 'email',
  })
  @IsEmail({}, { message: i18nValidationMessage('validation.isEmail') })
  @IsNotEmpty({ message: i18nValidationMessage('validation.isNotEmpty') })
  email: string;

  @ApiProperty({ example: '123456' })
  @IsNotEmpty({ message: i18nValidationMessage('validation.isNotEmpty') })
  @Length(6, 6, { message: i18nValidationMessage('validation.length') })
  code: string;

  @ApiProperty({ example: 'NewStrongPassword123' })
  @IsNotEmpty({ message: i18nValidationMessage('validation.isNotEmpty') })
  @MinLength(8, { message: i18nValidationMessage('validation.minLength') })
  newPassword: string;
}
