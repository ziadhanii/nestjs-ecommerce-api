import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  UseInterceptors,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { type ClassConstructor, plainToInstance } from 'class-transformer';
import { PaginatedResult } from '../paginated-result';

type SerializedResponse<T> = T | T[] | PaginatedResult<T>;

export function Serialize<T>(dto: ClassConstructor<T>) {
  return UseInterceptors(new SerializeInterceptor(dto));
}

@Injectable()
export class SerializeInterceptor<T> implements NestInterceptor {
  constructor(private readonly dto: ClassConstructor<T>) {}

  intercept(
    context: ExecutionContext,
    handler: CallHandler,
  ): Observable<SerializedResponse<T>> {
    return handler.handle().pipe(
      map((data): SerializedResponse<T> => {
        if (data instanceof PaginatedResult) {
          return {
            data: plainToInstance(this.dto, data.data, {
              excludeExtraneousValues: true,
            }),
            meta: data.meta,
          };
        }

        return plainToInstance(this.dto, data, {
          excludeExtraneousValues: true,
        });
      }),
    );
  }
}
