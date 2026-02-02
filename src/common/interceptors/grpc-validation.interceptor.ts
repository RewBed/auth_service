import { Injectable, NestInterceptor, ExecutionContext, CallHandler, BadRequestException } from '@nestjs/common';
import { Observable } from 'rxjs';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class GrpcValidationInterceptor implements NestInterceptor {
  constructor(private readonly dtoClass: any) {}

  async intercept(context: ExecutionContext, next: CallHandler): Promise<Observable<any>> {
    const data = context.switchToRpc().getData();
    const dtoObject = plainToInstance(this.dtoClass, data);

    const errors = await validate(dtoObject);
    if (errors.length > 0) {
      const messages = errors
        .map(err => Object.values(err.constraints || {}))
        .flat();
      throw new BadRequestException(messages);
    }

    return next.handle();
  }
}
