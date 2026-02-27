// apps/user/src/main.ts
import { NestFactory } from '@nestjs/core';
import { Transport } from '@nestjs/microservices';
import { UserModule } from './user.module';

async function bootstrap() {
    const app = await NestFactory.createMicroservice(UserModule, {
        transport: Transport.TCP,
        options: { host: 'localhost', port: 3003 },
    });
    await app.listen();
    console.log('👤 User Service running on port 3003');
}
bootstrap();