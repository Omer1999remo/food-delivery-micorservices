import { NestFactory } from '@nestjs/core';
import { Transport } from '@nestjs/microservices';
import { RestaurantModule } from './restaurant.module';

async function bootstrap() {
    const app = await NestFactory.createMicroservice(RestaurantModule, {
        transport: Transport.TCP,
        options: { host: 'localhost', port: 3001 },
    });
    await app.listen();
    console.log('🍽️ Restaurant Service running on port 3001');
}
bootstrap();