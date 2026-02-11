import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';

import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class PaginationInterceptor
  implements NestInterceptor {

  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<any> {

    return next.handle().pipe(
      map((result) => {

        const {
          data,
          total,
          page,
          pageSize,
        } = result;

        return {
          success: true,
          data,
          pagination: {
            totalItems: total,
            currentPage: page,
            pageSize,
            totalPages:
              Math.ceil(total / pageSize),
          },
        };
      }),
    );
  }
}
