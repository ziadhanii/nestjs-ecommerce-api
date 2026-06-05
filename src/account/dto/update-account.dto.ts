import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import { GenderEnum } from '../../user/enums/gender.enum';

export class UpdateAccountDto {
  @IsOptional()
  @IsString()
  @MinLength(3)
  @MaxLength(30)
  name?: string;

  @IsOptional()
  @IsString()
  avatar?: string;

  @IsOptional()
  @IsEnum(GenderEnum)
  gender?: GenderEnum;

  @IsOptional()
  @IsNumber()
  @Min(1)
  age?: number;

  @IsOptional()
  @Matches(/^01[0125][0-9]{8}$/)
  phoneNumber?: string;

  @IsOptional()
  @IsString()
  address?: string;
}
