import { Controller, Get } from '@nestjs/common';

@Controller('user')
export class UserController {
    @Get()
    getUser(): string {
        return 'Hello World! this is my first nestjs project my nam is sb sakib sarkar';
    }
}
