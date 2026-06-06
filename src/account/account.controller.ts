import { Body, Controller, Get, Put } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

import { Auth } from '../auth/decorators/auth.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import type { JwtPayload } from '../auth/interfaces/jwt-payload.interface';

import { AccountService } from './account.service';
import { UpdateAccountDto } from './dto/update-account.dto';
import { toProblem } from '../shared/results/to-problem';
import { Serialize } from '../shared/interceptors/serialize.interceptor';
import { UserDto } from '../user/dto/user.dto';

@ApiTags('Account')
@ApiBearerAuth()
@Auth()
@Serialize(UserDto)
@Controller('account')
export class AccountController {
  constructor(private readonly accountService: AccountService) {}

  @Get('me')
  @ApiOperation({
    summary: 'Get current user profile',
    description: 'Retrieve the profile information of the authenticated user.',
  })
  @ApiResponse({
    status: 200,
    description: 'Profile retrieved successfully.',
    type: UserDto,
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized.',
  })
  async getProfile(@CurrentUser() user: JwtPayload) {
    const result = await this.accountService.getProfile(user.sub);

    return result.isFailure ? toProblem(result) : result.value;
  }

  @Put('me')
  @ApiOperation({
    summary: 'Update current user profile',
    description: 'Update profile information for the authenticated user.',
  })
  @ApiResponse({
    status: 200,
    description: 'Profile updated successfully.',
    type: UserDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Validation failed.',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized.',
  })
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
  @ApiOperation({
    summary: 'Toggle account status',
    description: 'Activate or deactivate the authenticated user account.',
  })
  @ApiResponse({
    status: 200,
    description: 'Account status updated successfully.',
    type: UserDto,
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized.',
  })
  async toggleStatus(@CurrentUser() user: JwtPayload) {
    const result = await this.accountService.toggleStatus(user.sub);

    return result.isFailure ? toProblem(result) : result.value;
  }
}
