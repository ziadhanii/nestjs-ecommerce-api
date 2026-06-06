import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import {
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserDto } from './dto/user.dto';
import { UserService } from './user.service';
import { Serialize } from '../shared/interceptors/serialize.interceptor';
import { toProblem } from '../shared/results/to-problem';
import { QueryDto } from '../shared/query.dto';

@ApiTags('Users')
// @Auth(UserRoleEnum.ADMIN)
@Controller('users')
@Serialize(UserDto)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  @ApiOperation({
    summary: 'Get all users',
    description: 'Retrieve a paginated list of users.',
  })
  @ApiQuery({
    name: 'page',
    required: false,
    example: 1,
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    example: 10,
  })
  @ApiResponse({
    status: 200,
    description: 'Users retrieved successfully.',
    type: UserDto,
    isArray: true,
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized.',
  })
  async findAll(@Query() query: QueryDto) {
    return this.userService.findAll(query);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Create user',
    description: 'Create a new user account.',
  })
  @ApiResponse({
    status: 201,
    description: 'User created successfully.',
    type: UserDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Validation failed.',
  })
  @ApiResponse({
    status: 409,
    description: 'User already exists.',
  })
  async create(@Body() createUserDto: CreateUserDto) {
    const result = await this.userService.create(createUserDto);

    return result.isFailure ? toProblem(result) : result.value;
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get user by id',
    description: 'Retrieve a user by their unique identifier.',
  })
  @ApiParam({
    name: 'id',
    description: 'User identifier',
    example: '6852c7b4f56e123456789abc',
  })
  @ApiResponse({
    status: 200,
    description: 'User retrieved successfully.',
    type: UserDto,
  })
  @ApiResponse({
    status: 404,
    description: 'User not found.',
  })
  async findOne(@Param('id') id: string) {
    const result = await this.userService.findOne(id);

    return result.isFailure ? toProblem(result) : result.value;
  }

  @Put(':id')
  @ApiOperation({
    summary: 'Update user',
    description: 'Update an existing user.',
  })
  @ApiParam({
    name: 'id',
    description: 'User identifier',
    example: '6852c7b4f56e123456789abc',
  })
  @ApiResponse({
    status: 200,
    description: 'User updated successfully.',
    type: UserDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Validation failed.',
  })
  @ApiResponse({
    status: 404,
    description: 'User not found.',
  })
  async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    const result = await this.userService.update(id, updateUserDto);

    return result.isFailure ? toProblem(result) : result.value;
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Delete user',
    description: 'Delete a user by id.',
  })
  @ApiParam({
    name: 'id',
    description: 'User identifier',
    example: '6852c7b4f56e123456789abc',
  })
  @ApiResponse({
    status: 204,
    description: 'User deleted successfully.',
  })
  @ApiResponse({
    status: 404,
    description: 'User not found.',
  })
  async remove(@Param('id') id: string) {
    const result = await this.userService.remove(id);

    return result.isFailure ? toProblem(result) : result.value;
  }
}
