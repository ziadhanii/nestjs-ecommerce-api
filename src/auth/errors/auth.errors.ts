import { HttpStatus } from '@nestjs/common';
import { AppError } from '../../shared/results/app-error';

export class AuthErrors {
  static readonly TokenRequired = new AppError(
    'Auth.TokenRequired',
    'Authentication token is required',
    HttpStatus.UNAUTHORIZED,
  );

  static readonly InvalidToken = new AppError(
    'Auth.InvalidToken',
    'Invalid or expired token',
    HttpStatus.UNAUTHORIZED,
  );

  static readonly UserMissing = new AppError(
    'Auth.UserMissing',
    'User information is missing',
    HttpStatus.FORBIDDEN,
  );

  static readonly AccessDenied = new AppError(
    'Auth.AccessDenied',
    'You do not have permission to access this resource',
    HttpStatus.FORBIDDEN,
  );
}

