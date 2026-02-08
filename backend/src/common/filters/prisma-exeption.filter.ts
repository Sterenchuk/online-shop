// src/common/filters/prisma-exception.filter.ts
import { ArgumentsHost, Catch, HttpStatus, Logger } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { Prisma } from '@prisma/client';
import { Response } from 'express';

@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter extends BaseExceptionFilter {
  private readonly logger = new Logger(PrismaExceptionFilter.name);

  catch(exception: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    this.logger.error(`Prisma Error: ${exception.code} - ${exception.message}`);

    switch (exception.code) {
      case 'P2002': {
        // Unique constraint violation
        // Extract field from: "Unique constraint failed on the fields: `email`"
        const match = exception.message.match(/fields:\s*\(`([^`]+)`\)/);

        console.log(match);
        const field = match ? match[1] : 'field';
        response.status(HttpStatus.CONFLICT).json({
          success: false,
          message: `A user with this ${field} already exists`,
          error: 'Conflict',
          statusCode: HttpStatus.CONFLICT,
        });
        break;
      }
      case 'P2025': {
        // Record not found
        response.status(HttpStatus.NOT_FOUND).json({
          success: false,
          message: 'User not found',
          error: 'Not Found',
          statusCode: HttpStatus.NOT_FOUND,
        });
        break;
      }
      case 'P2003': {
        // Foreign key constraint violation
        response.status(HttpStatus.BAD_REQUEST).json({
          success: false,
          message: 'Invalid reference - related record does not exist',
          error: 'Bad Request',
          statusCode: HttpStatus.BAD_REQUEST,
        });
        break;
      }
      default:
        // Default 500 error for unknown Prisma errors
        response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
          success: false,
          message: 'An unexpected database error occurred',
          error: 'Internal Server Error',
          statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
        });
    }
  }
}
