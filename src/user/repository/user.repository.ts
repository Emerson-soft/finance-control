import { CreateUserDto } from '../dto/create-user.dto';
import { User } from '../entity/user.entity';

export abstract class UserRepository {
  abstract save(user: CreateUserDto): Promise<User>;
  abstract findByEmail(email: string): Promise<User | null>;
}
