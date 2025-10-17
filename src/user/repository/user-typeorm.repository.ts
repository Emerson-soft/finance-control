import { Injectable } from "@nestjs/common";
import { Repository } from "typeorm";
import { User } from "../entity/user.entity";
import { CreateUserDto } from "../dto/create-user.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { UserRepository } from "./user.repository";

@Injectable()
export class UserTypeormRepository implements UserRepository {

  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>
  ) { }

  async save(createUserDto: CreateUserDto): Promise<User> {
    return await this.userRepository.save(createUserDto)
  }

  async findById(id: number) {
    return await this.userRepository.findOneBy({ id })
  }

  async findByEmail(email: string): Promise<User | null> {    
    return await this.userRepository.findOneBy({ email })
  }

}