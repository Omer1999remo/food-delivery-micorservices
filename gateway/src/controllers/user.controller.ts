import { Controller, Post, Get, Body, Param, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { Observable } from 'rxjs';

@Controller('users')
export class UserController {
    constructor(@Inject('USER_SERVICE') private userClient: ClientProxy) { }

    @Post('register')
    register(@Body() createUserDto: any): Observable<any> {
        return this.userClient.send({ cmd: 'create_user' }, createUserDto);
    }

    @Post('login')
    login(@Body() credentials: any): Observable<any> {
        return this.userClient.send({ cmd: 'validate_user' }, credentials);
    }

    @Get(':id')
    getProfile(@Param('id') id: string): Observable<any> {
        return this.userClient.send({ cmd: 'get_user' }, id);
    }
}