import { Injectable } from '@nestjs/common';

export interface Order {
    id: string;
    userId: string;
    restaurantId: string;
    items: OrderItem[];
    total: number;
    status: 'pending' | 'confirmed' | 'preparing' | 'out_for_delivery' | 'delivered' | 'cancelled';
    deliveryAddress: string;
    phone: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface OrderItem {
    menuItemId: string;
    name: string;
    price: number;
    quantity: number;
}

@Injectable()
export class OrderService {
    private orders: Order[] = [];
    private idCounter = 1;

    create(orderData: any): Order {
        const order: Order = {
            id: String(this.idCounter++),
            ...orderData,
            status: 'pending',
            updatedAt: new Date(),
        };
        this.orders.push(order);
        console.log(`✅ New order created: ${order.id} - Total: $${order.total}`);
        return order;
    }

    findOne(id: string): Order | undefined {
        return this.orders.find(o => o.id === id);
    }

    findByUser(userId: string): Order[] {
        return this.orders.filter(o => o.userId === userId).sort((a, b) =>
            b.createdAt.getTime() - a.createdAt.getTime()
        );
    }

    updateStatus(id: string, status: string): Order | undefined {
        const order = this.findOne(id);
        if (order) {
            order.status = status as any;
            order.updatedAt = new Date();
            console.log(`🔄 Order ${id} status updated to: ${status}`);
        }
        return order;
    }
}