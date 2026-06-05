import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserDto } from './dto/user.dto';
import { UserService } from './user.service';
import { Serialize } from '../shared/interceptors/serialize.interceptor';
import { toProblem } from '../shared/results/to-problem';
import { Auth } from '../auth/decorators/auth.decorator';
import { UserRoleEnum } from './enums/user-role.enum';
import { QueryDto } from '../shared/query.dto';

@Controller('users')
@Serialize(UserDto)
//@Auth(UserRoleEnum.ADMIN)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  async findAll(@Query() query: QueryDto) {
    return this.userService.findAll(query);
  }
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createUserDto: CreateUserDto) {
    const result = await this.userService.create(createUserDto);
    return result.isFailure ? toProblem(result) : result.value;
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const result = await this.userService.findOne(id);
    return result.isFailure ? toProblem(result) : result.value;
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    const result = await this.userService.update(id, updateUserDto);
    return result.isFailure ? toProblem(result) : result.value;
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) {
    const result = await this.userService.remove(id);
    return result.isFailure ? toProblem(result) : result.value;
  }
}
