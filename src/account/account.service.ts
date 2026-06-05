import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { User } from '../user/user.schema';
import { Result } from '../shared/results/result';
import { UserErrors } from '../user/errors/user.errors';
import { UpdateAccountDto } from './dto/update-account.dto';

@Injectable()
export class AccountService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<User>,
  ) {}

  async getProfile(id: string): Promise<Result<User>> {
    const user = await this.userModel.findById(id);

    if (!user) {
      return Result.failure(UserErrors.UserNotFound);
    }

    return Result.success(user);
  }

  async updateProfile(
    id: string,
    updateData: UpdateAccountDto,
  ): Promise<Result<User>> {
    const updatedUser = await this.userModel.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updatedUser) {
      return Result.failure(UserErrors.UserNotFound);
    }

    return Result.success(updatedUser);
  }

  async toggleStatus(userId: string): Promise<Result> {
    const user = await this.userModel.findById(userId);

    if (!user) {
      return Result.failure(UserErrors.UserNotFound);
    }
    await this.userModel.findByIdAndUpdate(
      userId,
      { active: false },
      {
        new: true,
        runValidators: true,
      },
    );
    return Result.success();
  }
}
