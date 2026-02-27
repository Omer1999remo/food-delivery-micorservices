import { Injectable } from '@nestjs/common';

export interface Restaurant {
    id: string;
    name: string;
    cuisine: string;
    rating: number;
    deliveryTime: number; // minutes
    minOrder: number;
    image: string;
}

export interface MenuItem {
    id: string;
    restaurantId: string;
    name: string;
    description: string;
    price: number;
    category: string;
    image: string;
}

@Injectable()
export class RestaurantService {
    private restaurants: Restaurant[] = [
        {
            id: '1',
            name: "Burger King's",
            cuisine: 'American',
            rating: 4.5,
            deliveryTime: 30,
            minOrder: 15,
            image: 'https://example.com/burger.jpg',
        },
        {
            id: '2',
            name: 'Sushi Master',
            cuisine: 'Japanese',
            rating: 4.8,
            deliveryTime: 45,
            minOrder: 25,
            image: 'https://example.com/sushi.jpg',
        },
        {
            id: '3',
            name: 'Pizza Palace',
            cuisine: 'Italian',
            rating: 4.3,
            deliveryTime: 35,
            minOrder: 20,
            image: 'https://example.com/pizza.jpg',
        },
    ];

    private menuItems: MenuItem[] = [
        { id: '1', restaurantId: '1', name: 'Classic Burger', description: 'Beef patty with cheese', price: 12.99, category: 'Burgers', image: 'burger.jpg' },
        { id: '2', restaurantId: '1', name: 'Fries', description: 'Crispy golden fries', price: 4.99, category: 'Sides', image: 'fries.jpg' },
        { id: '3', restaurantId: '2', name: 'Salmon Roll', description: 'Fresh salmon sushi', price: 8.99, category: 'Sushi', image: 'salmon.jpg' },
        { id: '4', restaurantId: '2', name: 'Tempura Udon', description: 'Noodles with crispy shrimp', price: 14.99, category: 'Noodles', image: 'udon.jpg' },
        { id: '5', restaurantId: '3', name: 'Margherita', description: 'Classic tomato and mozzarella', price: 16.99, category: 'Pizza', image: 'margherita.jpg' },
        { id: '6', restaurantId: '3', name: 'Pepperoni', description: 'Spicy pepperoni pizza', price: 18.99, category: 'Pizza', image: 'pepperoni.jpg' },
    ];

    findAll(): Restaurant[] {
        return this.restaurants;
    }

    findOne(id: string): Restaurant | undefined {
        return this.restaurants.find(r => r.id === id);
    }

    getMenu(restaurantId: string): MenuItem[] {
        return this.menuItems.filter(item => item.restaurantId === restaurantId);
    }
}