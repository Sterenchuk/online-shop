// src/common/filters/all-exceptions.filter.ts
import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';
import { Prisma } from '@prisma/client';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  constructor(private readonly httpAdapterHost: HttpAdapterHost) {}

  catch(exception: unknown, host: ArgumentsHost): void {
    const { httpAdapter } = this.httpAdapterHost;
    const ctx = host.switchToHttp();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message: string | string[] = 'Internal server error';
    let error = 'InternalServerError';

    // 1. Handle Prisma Errors
    if (exception instanceof Prisma.PrismaClientKnownRequestError) {
      const prismaError = this.handlePrismaError(exception);
      status = prismaError.status;
      message = prismaError.message;
      error = prismaError.error;
      this.logger.warn(`Prisma Error: ${exception.code} - ${exception.message}`);
    }

    // 2. Handle HTTP Exceptions (including custom business logic exceptions)
    else if (exception instanceof HttpException) {
      status = exception.getStatus();
      const response = exception.getResponse();

      if (typeof response === 'object' && response !== null) {
        message = (response as any).message || exception.message;
        error = (response as any).error || exception.name;
      } else {
        message = exception.message;
        error = exception.name;
      }

      this.logger.warn(`HTTP Exception: ${status} - ${exception.message}`);
    }

    // 3. Handle Validation Errors (from class-validator)
    else if (this.isValidationError(exception)) {
      status = HttpStatus.BAD_REQUEST;
      message = this.extractValidationMessages(exception);
      error = 'ValidationError';
      this.logger.warn(`Validation Error: ${JSON.stringify(message)}`);
    }
    // 4. Handle Unknown Errors
    else if (exception instanceof Error) {
      message = exception.message;
      error = exception.name;
      this.logger.error(`Unexpected Error: ${exception.message}`, exception.stack);
    }

    const responseBody = {
      success: false,
      statusCode: status,
      error,
      message: Array.isArray(message) ? message : [message],
      //timestamp: new Date().toISOString(),
      //path: httpAdapter.getRequestUrl(ctx.getRequest()),
    };

    httpAdapter.reply(ctx.getResponse(), responseBody, status);
  }

  private handlePrismaError(exception: Prisma.PrismaClientKnownRequestError): {
    status: number;
    message: string;
    error: string;
  } {
    switch (exception.code) {
      case 'P2002': {
        // Unique constraint violation
        const match = exception.message.match(/fields:\s*\(`([^`]+)`\)/);
        const field = match ? match[1] : 'field';
        return {
          status: HttpStatus.CONFLICT,
          message: `A record with this ${field} already exists`,
          error: 'Conflict',
        };
      }
      case 'P2025': {
        // Record not found
        return {
          status: HttpStatus.NOT_FOUND,
          message: 'Record not found',
          error: 'NotFound',
        };
      }
      case 'P2003': {
        // Foreign key constraint violation
        return {
          status: HttpStatus.BAD_REQUEST,
          message: 'Invalid reference - related record does not exist',
          error: 'BadRequest',
        };
      }
      case 'P2014': {
        // Required relation violation
        return {
          status: HttpStatus.BAD_REQUEST,
          message: 'Required relation is missing',
          error: 'BadRequest',
        };
      }
      default:
        return {
          status: HttpStatus.INTERNAL_SERVER_ERROR,
          message: 'An unexpected database error occurred',
          error: 'DatabaseError',
        };
    }
  }

  private isValidationError(exception: unknown): boolean {
    return (
      exception instanceof Error &&
      exception.name === 'BadRequestException' &&
      Array.isArray((exception as any).response?.message)
    );
  }

  private extractValidationMessages(exception: unknown): string[] {
    if (exception instanceof Error) {
      const response = (exception as any).response;
      if (response && Array.isArray(response.message)) {
        return response.message;
      }
    }
    return ['Validation failed'];
  }
}
