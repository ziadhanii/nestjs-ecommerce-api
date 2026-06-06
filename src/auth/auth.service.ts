import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { JwtService } from '@nestjs/jwt';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';

import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { AuthResponseDto } from './dto/auth.response.dto';

import { User, UserDocument } from '../user/user.schema';
import { Result } from '../shared/results/result';
import { UserErrors } from '../user/errors/user.errors';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto): Promise<Result<AuthResponseDto>> {
    const existingUser = await this.userModel
      .findOne({ email: registerDto.email })
      .lean();

    if (existingUser) {
      return Result.failure(UserErrors.DuplicateEmail);
    }

    const newUser = await this.userModel.create({
      name: registerDto.name,
      email: registerDto.email,
      password: registerDto.password,
    });

    const accessToken = await this.generateToken(newUser);

    return Result.success(this.mapToAuthResponse(newUser, accessToken));
  }

  async login(loginDto: LoginDto): Promise<Result<AuthResponseDto>> {
    const user = await this.userModel
      .findOne({ email: loginDto.email })
      .select('+password');

    if (!user) {
      return Result.failure(UserErrors.InvalidCredentials);
    }

    if (!user.active) {
      return Result.failure(UserErrors.AccountDisabled);
    }

    const isPasswordValid = await bcrypt.compare(
      loginDto.password,
      user.password,
    );

    if (!isPasswordValid) {
      return Result.failure(UserErrors.InvalidCredentials);
    }

    const accessToken = await this.generateToken(user);

    return Result.success(this.mapToAuthResponse(user, accessToken));
  }

  private async generateToken(user: UserDocument): Promise<string> {
    return this.jwtService.signAsync({
      sub: user._id.toString(),
      email: user.email,
      roles: [user.role],
    });
  }

  private mapToAuthResponse(
    user: UserDocument,
    accessToken: string,
  ): AuthResponseDto {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      accessToken,
    };
  }
}
