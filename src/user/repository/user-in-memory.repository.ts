import { CreateUserDto } from '../dto/create-user.dto';
import { User } from '../entity/user.entity';
import { UserRepository } from './user.repository';

export class UserInMemoryRepository implements UserRepository {
  private users: User[] = [];

  async findById(id: number): Promise<User | null> {
    return this.users.find((user) => user.id === id) ?? null;
  }

  async save(payload: CreateUserDto): Promise<User> {
    const user = new User();
    user.company = payload.company;
    user.email = payload.email;
    user.customer_type = payload.customer_type;
    user.created_at = new Date();
    user.password = payload.password;
    user.id = new Date().getTime();

    this.users.push(user);
    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.users.find((user) => user.email === email) ?? null;
  }
}
