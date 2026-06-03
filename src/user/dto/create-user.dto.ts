import {
  IsBoolean,
  IsEmail,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { UserRoleEnum } from '../enums/user-role.enum';
import { GenderEnum } from '../enums/gender.enum';
import { i18nValidationMessage } from 'nestjs-i18n';

export class CreateUserDto {
  @ApiProperty({ example: 'Ahmed Ali' })
  @IsString({ message: i18nValidationMessage('validation.isString') })
  @MinLength(3, { message: i18nValidationMessage('validation.minLength') })
  @MaxLength(30, { message: i18nValidationMessage('validation.maxLength') })
  name: string;

  @ApiProperty({ example: 'ahmed@example.com' })
  @IsEmail({}, { message: i18nValidationMessage('validation.isEmail') })
  email: string;

  @ApiProperty({ example: 'password123' })
  @IsString({ message: i18nValidationMessage('validation.isString') })
  @MinLength(3, { message: i18nValidationMessage('validation.minLength') })
  @MaxLength(20, { message: i18nValidationMessage('validation.maxLength') })
  password: string;

  @ApiPropertyOptional({ enum: UserRoleEnum })
  @IsOptional()
  @IsEnum(UserRoleEnum, { message: i18nValidationMessage('validation.isEnum') })
  role?: UserRoleEnum;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean({ message: i18nValidationMessage('validation.isBoolean') })
  active?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString({ message: i18nValidationMessage('validation.isString') })
  avatar?: string;

  @ApiPropertyOptional({ enum: GenderEnum })
  @IsOptional()
  @IsEnum(GenderEnum, { message: i18nValidationMessage('validation.isEnum') })
  gender?: GenderEnum;

  @ApiPropertyOptional({ example: 25 })
  @IsOptional()
  @IsNumber({}, { message: i18nValidationMessage('validation.isNumber') })
  @Min(1, { message: i18nValidationMessage('validation.min') })
  age?: number;

  @ApiPropertyOptional({ example: '01012345678' })
  @IsOptional()
  @Matches(/^01[0125][0-9]{8}$/, {
    message: i18nValidationMessage('validation.matches'),
  })
  phoneNumber?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString({ message: i18nValidationMessage('validation.isString') })
  address?: string;
}
