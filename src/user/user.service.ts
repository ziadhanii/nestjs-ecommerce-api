import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';

import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './user.schema';
import { Result } from '../shared/results/result';
import { UserErrors } from './errors/user.errors';
import { PaginatedResult } from '../shared/paginated-result';
import { QueryDto, SortOrder } from '../shared/query.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<User>,
  ) {}

  async findAll(query: QueryDto): Promise<PaginatedResult<User>> {
    const {
      page = 1,
      limit = 10,
      search,
      sortBy = 'createdAt',
      sortOrder = SortOrder.DESC,
    } = query;

    const skip = (page - 1) * limit;

    // Search
    const filter: Record<string, any> = {};

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    // Sort
    const sort: Record<string, 1 | -1> = {
      [sortBy]: sortOrder === SortOrder.ASC ? 1 : -1,
    };

    const [data, total] = await Promise.all([
      this.userModel.find(filter).sort(sort).skip(skip).limit(limit),
      this.userModel.countDocuments(filter),
    ]);

    return new PaginatedResult(data, total, page, limit);
  }

  async create(createUserDto: CreateUserDto): Promise<Result<User>> {
    const exists = await this.userModel.findOne({ email: createUserDto.email });

    if (exists) {
      return Result.failure(UserErrors.DuplicateEmail);
    }
    createUserDto.active = true;
    createUserDto.password = await bcrypt.hash(createUserDto.password, 10);
    const created = await this.userModel.create(createUserDto);
    return Result.success(created);
  }

  async findOne(id: string): Promise<Result<User>> {
    const user = await this.userModel.findById(id);

    if (!user) {
      return Result.failure(UserErrors.UserNotFound);
    }

    return Result.success(user);
  }

  async update(
    id: string,
    updateUserDto: UpdateUserDto,
  ): Promise<Result<User>> {
    if (updateUserDto.password) {
      updateUserDto.password = await bcrypt.hash(updateUserDto.password, 10);
    }

    const updated = await this.userModel.findByIdAndUpdate(id, updateUserDto, {
      new: true,
    });

    if (!updated) {
      return Result.failure(UserErrors.UserNotFound);
    }

    return Result.success(updated);
  }

  async remove(id: string): Promise<Result> {
    const deleted = await this.userModel.findByIdAndDelete(id);

    if (!deleted) {
      return Result.failure(UserErrors.UserNotFound);
    }

    return Result.success();
  }
}
