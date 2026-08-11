import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { UsersService, User } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  public getUsers(): User[] {
    return this.usersService.findAll();
  }

  @Get(':id')
  public getUserById(@Param('id') id: string): User | undefined {
    return this.usersService.findById(id);
  }

  @Post()
  public createUser(@Body() body: Omit<User, 'id'>): User {
    return this.usersService.create(body);
  }
}
