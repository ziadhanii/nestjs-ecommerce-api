import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { UserRoleEnum } from './enums/user-role.enum';
import { GenderEnum } from './enums/gender.enum';
import * as bcrypt from 'bcrypt';
import { HydratedDocument } from 'mongoose';

@Schema({
  timestamps: true,
  versionKey: false,
})
export class User {
  @Prop({ required: true, minlength: 3, maxlength: 30, trim: true })
  name: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ required: true, select: false })
  password: string;

  @Prop({ enum: UserRoleEnum, default: UserRoleEnum.USER, required: true })
  role: UserRoleEnum;

  @Prop({ default: true })
  active: boolean;

  @Prop({ default: false })
  isEmailVerified: boolean;

  @Prop()
  verificationCode?: string;

  @Prop()
  verificationCodeExpiresAt?: Date;

  @Prop()
  avatar?: string;

  @Prop({ enum: GenderEnum })
  gender?: GenderEnum;

  @Prop({ min: 1 })
  age?: number;

  @Prop({ match: /^01[0125][0-9]{8}$/ })
  phoneNumber?: string;

  @Prop()
  address?: string;
}

export type UserDocument = HydratedDocument<User>;

export const UserSchema = SchemaFactory.createForClass(User);
UserSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 10);
});
