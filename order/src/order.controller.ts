import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { OrderService } from './order.service';

@Controller()
export class OrderController {
    constructor(private readonly orderService: OrderService) { }

    @MessagePattern({ cmd: 'create_order' })
    createOrder(data: any) {
        return this.orderService.create(data);
    }

    @MessagePattern({ cmd: 'get_order' })
    getOrder(id: string) {
        return this.orderService.findOne(id);
    }

    @MessagePattern({ cmd: 'get_user_orders' })
    getUserOrders(userId: string) {
        return this.orderService.findByUser(userId);
    }

    @MessagePattern({ cmd: 'update_order_status' })
    updateStatus(data: { id: string; status: string }) {
        return this.orderService.updateStatus(data.id, data.status);
    }
}