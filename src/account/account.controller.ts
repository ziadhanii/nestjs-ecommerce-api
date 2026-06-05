import { Body, Controller, Get, Put } from '@nestjs/common';

import { Auth } from '../auth/decorators/auth.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import type { JwtPayload } from '../auth/interfaces/jwt-payload.interface';

import { AccountService } from './account.service';
import { UpdateAccountDto } from './dto/update-account.dto';
import { toProblem } from '../shared/results/to-problem';
import { Serialize } from '../shared/interceptors/serialize.interceptor';
import { UserDto } from '../user/dto/user.dto';

@Auth()
@Serialize(UserDto)
@Controller('account')
export class AccountController {
  constructor(private readonly accountService: AccountService) {}

  @Get('me')
  async getProfile(@CurrentUser() user: JwtPayload) {
    const result = await this.accountService.getProfile(user.sub);

    return result.isFailure ? toProblem(result) : result.value;
  }

  @Put('me')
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
  async toggleStatus(@CurrentUser() user: JwtPayload) {
    const result = await this.accountService.toggleStatus(user.sub);

    return result.isFailure ? toProblem(result) : result.value;
  }
}
