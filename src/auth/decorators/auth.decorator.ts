import { applyDecorators, UseGuards } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '../guards/auth.guard';
import { RolesGuard } from '../guards/roles.guard';
import { Roles } from './roles.decorator';
import { UserRoleEnum } from '../../user/enums/user-role.enum';

export function Auth(...roles: UserRoleEnum[]) {
  return applyDecorators(
    ApiBearerAuth('JWT-auth'),
    Roles(roles),
    UseGuards(AuthGuard, RolesGuard),
  );
}
