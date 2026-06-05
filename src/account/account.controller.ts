import { Body, Controller, Get, Patch, Post, Put } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

import { Auth } from '../auth/decorators/auth.decorator';
import { CurrentUser } from '../modules/auth/decorators/current-user.decorator';
import type { JwtPayload } from '../auth/interfaces/jwt-payload.interface';

import { AccountService } from './account.service';
import { UpdateAccountDto } from './dto/update-account.dto';
import { toProblem } from '../shared/results/to-problem';
import { Serialize } from '../shared/interceptors/serialize.interceptor';
import { UserDto } from '../user/dto/user.dto';

@Controller('account')
export class AccountController {
  constructor(
    private readonly accountService: AccountService,
    private readonly jwtService: JwtService,
  ) {}

  @Post('login')
  async login() {
    return {
      token: await this.jwtService.signAsync({
        sub: '6a20b355b6841cc97c3739c7',
      }),
    };
  }

  @Get('me')
  @Auth()
  async getProfile(@CurrentUser() user: JwtPayload) {
    const result = await this.accountService.getProfile(user.sub);

    return result.isFailure ? toProblem(result) : result.value;
  }

  @Patch('me')
  @Auth()
  @Serialize(UserDto)
  async updateProfile(
    @CurrentUser() user: JwtPayload,
    @Body() updateAccountDto: UpdateAccountDto,
  ) {
    const result = await this.accountService.updateProfile(
      user.sub,
      updateAccountDto,
    );

    return result.isFailure ? toProblem(result) : result.value;
  }

  @Put('status')
  @Auth()
  @Serialize(UserDto)
  async toggleStatus(@CurrentUser() user: JwtPayload) {
    const result = await this.accountService.toggleStatus(user.sub);

    return result.isFailure ? toProblem(result) : result.value;
  }
}
