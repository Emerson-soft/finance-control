import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { hashing } from '../util/hashing';
import { UserRepository } from './repository/user.repository';

@Injectable()
export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async createUser(createUserDto: CreateUserDto) {
    const passwordHashing = await hashing(createUserDto.password);

    if (await this.alreadyExistUser(createUserDto.email)) {
      throw new BadRequestException('Usuário já existe!');
    }

    return await this.userRepository.save({
      company: createUserDto.company,
      customer_type: createUserDto.customer_type,
      email: createUserDto.email,
      password: passwordHashing,
    });
  }

  private async alreadyExistUser(email: string): Promise<boolean> {
    const user = await this.userRepository.findByEmail(email);
    return !!user;
  }
}
