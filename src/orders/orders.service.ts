import { Injectable } from '@nestjs/common';
import { PricingUtil } from '../common/utilities/pricing.util';

export interface Order {
  id: string;
  userId: string;
  total: number;
}

@Injectable()
export class OrdersService {
  private orders: Order[] = [];

  public createOrder(userId: string, qty: number, price: number, tier: string): Order {
    const total = PricingUtil.calculateTieredPrice(qty, price, tier);
    const order: Order = {
      id: String(this.orders.length + 1),
      userId,
      total
    };
    this.orders.push(order);
    return order;
  }

  public findAll(): Order[] {
    return this.orders;
  }
}
