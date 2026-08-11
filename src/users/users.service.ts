import { Injectable } from '@nestjs/common';
import { ValidationUtil } from '../common/utilities/validation.util';

export interface User {
  id: string;
  name: string;
  email: string;
  tier: 'REGULAR' | 'GOLD' | 'VIP';
}

@Injectable()
export class UsersService {
  private users: User[] = [
    { id: '1', name: 'Alice', email: 'alice@example.com', tier: 'VIP' },
    { id: '2', name: 'Bob', email: 'bob@example.com', tier: 'GOLD' }
  ];

  public findAll(): User[] {
    return this.users;
  }

  public findById(id: string): User | undefined {
    return this.users.find(u => u.id === id);
  }

  public create(user: Omit<User, 'id'>): User {
    if (!ValidationUtil.isValidEmail(user.email)) {
      throw new Error('Invalid user email');
    }
    const newUser: User = { id: String(this.users.length + 1), ...user };
    this.users.push(newUser);
    return newUser;
  }
}
