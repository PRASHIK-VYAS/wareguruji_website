import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse();
    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;
    const response =
      exception instanceof HttpException ? exception.getResponse() : null;
    const message =
      typeof response === 'string'
        ? response
        : (response as any)?.message || (exception as Error)?.message || 'Error';
    res.status(status).json({
      data: null,
      meta: {},
      error: {
        code: HttpStatus[status] || 'ERROR',
        message: Array.isArray(message) ? message.join(', ') : message,
      },
    });
  }
}
