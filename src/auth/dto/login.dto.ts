import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { i18nValidationMessage } from 'nestjs-i18n';

export class LoginDto {
  @ApiProperty({ example: 'ahmed@example.com' })
  @IsEmail({}, { message: i18nValidationMessage('validation.isEmail') })
  @IsNotEmpty()
  email: string;

  @ApiProperty({ example: 'password123' })
  @IsString({ message: i18nValidationMessage('validation.isString') })
  @IsNotEmpty()
  @MinLength(3, { message: i18nValidationMessage('validation.minLength') })
  @MaxLength(20, { message: i18nValidationMessage('validation.maxLength') })
  password: string;
}
