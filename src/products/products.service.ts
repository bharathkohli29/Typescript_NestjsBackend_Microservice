import { Injectable } from '@nestjs/common';

export interface Product {
  id: string;
  name: string;
  price: number;
}

@Injectable()
export class ProductsService {
  private products: Product[] = [
    { id: '101', name: 'NestJS Microservice Course', price: 99.99 }
  ];

  public findAll(): Product[] {
    return this.products;
  }
}
