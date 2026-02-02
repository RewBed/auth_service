import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
    const app = await NestFactory.create(AppModule)

    // global validation
    app.useGlobalPipes(new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: false,
        transform: true
    }))

    // gRPC
    app.connectMicroservice<MicroserviceOptions>({
        transport: Transport.GRPC,
        options: {
            url: '0.0.0.0:50051',
            package: 'auth',
            protoPath: join(__dirname, '../../src/proto/auth.proto'),
        },
    });

    await app.startAllMicroservices();
    await app.listen(3000);
}
bootstrap();
