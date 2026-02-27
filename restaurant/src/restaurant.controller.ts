import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { RestaurantService } from './restaurant.service';

@Controller()
export class RestaurantController {
    constructor(private readonly restaurantService: RestaurantService) { }

    @MessagePattern({ cmd: 'get_restaurants' })
    getAllRestaurants() {
        return this.restaurantService.findAll();
    }

    @MessagePattern({ cmd: 'get_restaurant' })
    getRestaurant(id: string) {
        return this.restaurantService.findOne(id);
    }

    @MessagePattern({ cmd: 'get_menu' })
    getMenu(restaurantId: string) {
        return this.restaurantService.getMenu(restaurantId);
    }
}