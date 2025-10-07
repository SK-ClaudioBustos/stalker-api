import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { GqlArgumentsHost } from '@nestjs/graphql';
import { Response } from 'express';

@Catch(HttpException)
export class CustomExceptionHandlerFilter<T>
  implements ExceptionFilter<HttpException>
{
  catch(exception: HttpException, host: ArgumentsHost) {
    // Detectamos si viene de GraphQL
    const gqlHost = GqlArgumentsHost.create(host);

    // Si tiene "getContext", es un request GraphQL
    if (gqlHost?.getContext()) {
      // Re-lanzamos la excepción y dejamos que GraphQL la maneje
      throw exception;
    }

    // Caso HTTP clásico (Express)
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const exceptionResponse: any = exception.getResponse();

    const status =
      exceptionResponse?.status ||
      exceptionResponse?.statusCode ||
      exception.getStatus?.() ||
      HttpStatus.INTERNAL_SERVER_ERROR;

    const message =
      exceptionResponse?.message ||
      exceptionResponse ||
      'Internal server error';

    response.status(status).json({
      statusCode: status,
      message,
    });
  }
}
