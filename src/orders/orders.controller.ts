import { Controller, Get, Post, Body } from '@nestjs/common';
import { OrdersService, Order } from './orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  public getOrders(): Order[] {
    return this.ordersService.findAll();
  }

  @Post()
  public createOrder(@Body() body: { userId: string; qty: number; price: number; tier: string }): Order {
    return this.ordersService.createOrder(body.userId, body.qty, body.price, body.tier);
  }
}
