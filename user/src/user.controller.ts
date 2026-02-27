import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { UserService } from './user.service';

@Controller()
export class UserController {
    constructor(private readonly userService: UserService) { }

    @MessagePattern({ cmd: 'create_user' })
    createUser(data: any) {
        return this.userService.create(data);
    }

    @MessagePattern({ cmd: 'get_user' })
    getUser(id: string) {
        return this.userService.findOne(id);
    }

    @MessagePattern({ cmd: 'validate_user' })
    validateUser(credentials: { email: string; password: string }) {
        return this.userService.validate(credentials);
    }
}