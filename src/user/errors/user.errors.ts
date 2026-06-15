import { HttpStatus } from '@nestjs/common';
import { AppError } from '../../shared/results/app-error';

export class UserErrors {
  static readonly InvalidCredentials = new AppError(
    'User.InvalidCredentials',
    'Invalid email or password',
    HttpStatus.UNAUTHORIZED,
  );

  static readonly DuplicateEmail = new AppError(
    'User.DuplicateEmail',
    'Another user with the same email already exists',
    HttpStatus.CONFLICT,
  );

  static readonly UserNotFound = new AppError(
    'User.UserNotFound',
    'User not found',
    HttpStatus.NOT_FOUND,
  );

  static readonly AccountDisabled = new AppError(
    'User.AccountDisabled',
    'Your account has been disabled',
    HttpStatus.FORBIDDEN,
  );

  static readonly InvalidVerificationCode = new AppError(
    'User.InvalidVerificationCode',
    'Invalid verification code',
    HttpStatus.BAD_REQUEST,
  );

  static readonly VerificationCodeExpired = new AppError(
    'User.VerificationCodeExpired',
    'Verification code has expired, please request a new one',
    HttpStatus.BAD_REQUEST,
  );

  static readonly TooManyRequests = new AppError(
    'User.TooManyRequests',
    'Too many requests, please try again later',
    HttpStatus.TOO_MANY_REQUESTS,
  );
}
