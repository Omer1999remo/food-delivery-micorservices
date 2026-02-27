import { NestFactory } from '@nestjs/core';
import { Transport } from '@nestjs/microservices';
import { OrderModule } from './order.module';

async function bootstrap() {
    const app = await NestFactory.createMicroservice(OrderModule, {
        transport: Transport.TCP,
        options: { host: 'localhost', port: 3002 },
    });
    await app.listen();
    console.log('📦 Order Service running on port 3002');
}
bootstrap();