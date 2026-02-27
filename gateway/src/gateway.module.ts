import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { RestaurantController } from './controllers/restaurant.controller';
import { OrderController } from './controllers/order.controller';
import { UserController } from './controllers/user.controller';

@Module({
    imports: [
        ClientsModule.register([
            {
                name: 'RESTAURANT_SERVICE',
                transport: Transport.TCP,
                options: { host: 'localhost', port: 3001 },
            },
            {
                name: 'ORDER_SERVICE',
                transport: Transport.TCP,
                options: { host: 'localhost', port: 3002 },
            },
            {
                name: 'USER_SERVICE',
                transport: Transport.TCP,
                options: { host: 'localhost', port: 3003 },
            },
        ]),
    ],
    controllers: [RestaurantController, OrderController, UserController],
})
export class GatewayModule { }