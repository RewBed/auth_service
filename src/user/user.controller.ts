import { Controller, Get, Post, Delete, Body } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UserService } from './user.service';

@Controller('users')
export class UserController {
    constructor(private userService: UserService) {}

    @Post()
    async createUser(@Body() createUserDto: CreateUserDto) {
        return this.userService.createUser(createUserDto);
    }

    @Delete(':id')
    async deleteUser(@Body() data: any) {
        return this.userService.deleteUser(data.id);
    }

    @Get()
    async getUsers() {
        return this.userService.getUsers();
    }
}