import { Controller, Post, Get, Body, Param, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { Observable } from 'rxjs';

@Controller('orders')
export class OrderController {
    constructor(
        @Inject('ORDER_SERVICE') private orderClient: ClientProxy,
        @Inject('RESTAURANT_SERVICE') private restaurantClient: ClientProxy,
        @Inject('USER_SERVICE') private userClient: ClientProxy,
    ) { }

    @Post()
    async createOrder(@Body() createOrderDto: any) {
        // Validate restaurant exists
        const restaurant = await this.restaurantClient
            .send({ cmd: 'get_restaurant' }, createOrderDto.restaurantId)
            .toPromise();

        if (!restaurant) {
            throw new Error('Restaurant not found');
        }

        // Validate user exists
        const user = await this.userClient
            .send({ cmd: 'get_user' }, createOrderDto.userId)
            .toPromise();

        if (!user) {
            throw new Error('User not found');
        }

        // Calculate total
        const total = createOrderDto.items.reduce(
            (sum: number, item: any) => sum + item.price * item.quantity,
            0
        );

        return this.orderClient.send({ cmd: 'create_order' }, {
            ...createOrderDto,
            total,
            status: 'pending',
            createdAt: new Date(),
        });
    }

    @Get(':id')
    getOrder(@Param('id') id: string): Observable<any> {
        return this.orderClient.send({ cmd: 'get_order' }, id);
    }

    @Get('user/:userId')
    getUserOrders(@Param('userId') userId: string): Observable<any> {
        return this.orderClient.send({ cmd: 'get_user_orders' }, userId);
    }

    @Post(':id/status')
    updateStatus(
        @Param('id') id: string,
        @Body('status') status: string,
    ): Observable<any> {
        return this.orderClient.send({ cmd: 'update_order_status' }, { id, status });
    }
}