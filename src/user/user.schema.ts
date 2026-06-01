import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { UserRoleEnum } from './enums/user-role.enum';
import { GenderEnum } from './enums/gender.enum';

@Schema({
  timestamps: true,
  versionKey: false,
})
export class User {
  // Account Information

  @Prop({
    required: true,
    minlength: 3,
    maxlength: 30,
    trim: true,
  })
  name: string;

  @Prop({
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  })
  email: string;

  @Prop({
    required: true,
    minlength: 3,
    maxlength: 20,
    select: false,
  })
  password: string;

  // Authorization

  @Prop({
    enum: UserRoleEnum,
    default: UserRoleEnum.USER,
    required: true,
  })
  role: UserRoleEnum;

  @Prop({
    default: true,
  })
  active: boolean;

  // Email Verification

  @Prop({
    default: false,
  })
  isEmailVerified: boolean;

  @Prop()
  verificationCode?: string;

  @Prop()
  verificationCodeExpiresAt?: Date;

  // Profile Information

  @Prop()
  avatar?: string;

  @Prop({
    enum: GenderEnum,
  })
  gender?: GenderEnum;

  @Prop({
    min: 1,
  })
  age?: number;

  // Contact Information

  @Prop({
    match: /^01[0125][0-9]{8}$/,
  })
  phoneNumber?: string;

  @Prop()
  address?: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
