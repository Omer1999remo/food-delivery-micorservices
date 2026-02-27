import { Controller, Get, Post, Body, Param, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { Observable } from 'rxjs';

@Controller('restaurants')
export class RestaurantController {
    constructor(
        @Inject('RESTAURANT_SERVICE') private restaurantClient: ClientProxy,
    ) { }

    @Get()
    getAllRestaurants(): Observable<any> {
        return this.restaurantClient.send({ cmd: 'get_restaurants' }, {});
    }

    @Get(':id')
    getRestaurant(@Param('id') id: string): Observable<any> {
        return this.restaurantClient.send({ cmd: 'get_restaurant' }, id);
    }

    @Get(':id/menu')
    getMenu(@Param('id') id: string): Observable<any> {
        return this.restaurantClient.send({ cmd: 'get_menu' }, id);
    }
}