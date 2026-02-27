import { NestFactory } from '@nestjs/core';
import { GatewayModule } from './gateway.module';

async function bootstrap() {
    const app = await NestFactory.create(GatewayModule);
    app.enableCors();
    app.setGlobalPrefix('api/v1');
    await app.listen(3000);
    console.log('🚀 API Gateway running on http://localhost:3000');
}
bootstrap();