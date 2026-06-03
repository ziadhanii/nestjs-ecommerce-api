import {
  CanActivate,
  ExecutionContext,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';

import { Roles } from '../decorators/roles.decorator';
import { RequestWithUser } from '../interfaces/request-with-user.interface';
import { Result } from '../../shared/results/result';
import { toProblem } from '../../shared/results/to-problem';
import { AuthErrors } from '../errors/auth.errors';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const roles = this.reflector.getAllAndOverride<string[]>(Roles, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!roles?.length) {
      return true;
    }

    const request = context.switchToHttp().getRequest<RequestWithUser>();

    if (!request.user) {
      return toProblem(Result.failure(AuthErrors.UserMissing));
    }

    const userRoles = request.user.roles ?? [];

    if (userRoles.includes('admin')) {
      return true;
    }

    const hasRole = roles.some((role) => userRoles.includes(role));

    if (!hasRole) {
      return toProblem(Result.failure(AuthErrors.AccessDenied));
    }

    return true;
  }
}
