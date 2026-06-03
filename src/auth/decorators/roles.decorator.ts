import { Reflector } from '@nestjs/core';
import { UserRoleEnum } from '../../user/enums/user-role.enum';

export const Roles = Reflector.createDecorator<UserRoleEnum[]>();
