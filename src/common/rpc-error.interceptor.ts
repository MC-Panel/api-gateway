import {
  CallHandler,
  ExecutionContext,
  HttpException,
  HttpStatus,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable()
export class RpcErrorInterceptor implements NestInterceptor {
  intercept(_context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      catchError((err) => {
        const payload = err?.error;

        if (payload && typeof payload === 'object' && payload.code) {
          const status = this.mapCodeToHttpStatus(payload.code);

          return throwError(
            () =>
              new HttpException(
                {
                  statusCode: status,
                  error: payload.code,
                  message: payload.message ?? payload.code,
                },
                status,
              ),
          );
        }

        // Fallback
        return throwError(
          () =>
            new HttpException(
              'Internal server error',
              HttpStatus.INTERNAL_SERVER_ERROR,
            ),
        );
      }),
    );
  }

  private mapCodeToHttpStatus(code: string): HttpStatus {
    switch (code) {
      case 'INVALID_CREDENTIALS':
        return HttpStatus.UNAUTHORIZED;
      case 'USER_ALREADY_EXISTS':
        return HttpStatus.CONFLICT;
      case 'USER_NOT_FOUND':
        return HttpStatus.NOT_FOUND;
      default:
        return HttpStatus.BAD_REQUEST;
    }
  }
}
