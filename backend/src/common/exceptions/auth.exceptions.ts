import { HttpException, HttpStatus } from '@nestjs/common';

export class InvalidCredentialsException extends HttpException {
  constructor() {
    super(
      {
        massage: 'Invalid email or password',
        error: 'InvalidCredemtials',
      },
      HttpStatus.UNAUTHORIZED,
    );
  }
}

export class TokenExpiredException extends HttpException {
  constructor() {
    super(
      {
        massage: 'Token has expired',
        error: 'TokenExpired',
      },
      HttpStatus.UNAUTHORIZED,
    );
  }
}

export class InvalidTokenException extends HttpException {
  constructor() {
    super(
      {
        massage: 'Invalid token',
        error: 'InvalidToken',
      },
      HttpStatus.UNAUTHORIZED,
    );
  }
}
