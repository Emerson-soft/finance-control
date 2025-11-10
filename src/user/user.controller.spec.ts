import { Test, TestingModule } from '@nestjs/testing';
import { UserController } from './user.controller';
import { CreateUserDto } from './dto/create-user.dto';
import { UserCustomerType } from './../enum/user-customer-type';
import { UserInMemoryRepository } from './repository/user-in-memory.repository';
import { UserService } from './user.service';
import { UserRepository } from './repository/user.repository';
import { User } from './entity/user.entity';

describe('UserController', () => {
  let controller: UserController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserController],
      providers: [
        UserService,
        {
          provide: UserRepository,
          useClass: UserInMemoryRepository,
        },
      ],
    }).compile();

    controller = module.get(UserController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should be created a user', async () => {
    const userPayload: CreateUserDto = {
      email: 'emerson_10_s',
      company: 'zang',
      customer_type: UserCustomerType.OWNER,
      password: '1234',
    };
    const user = await controller.createUser(userPayload);
    expect(user).toBeInstanceOf(User);
    expect(user.id).toBeGreaterThan(0);
    expect(user.email).toEqual(userPayload.email);
    expect(user.company).toEqual(userPayload.company);
    expect(user.customer_type).toEqual(userPayload.customer_type);
    expect(user.password).not.toBeUndefined();
    expect(user.password).not.toEqual(userPayload.password);
  });

  // it('should throw BadRequest create a user already exesist!', async () => {
  //   const userPayload: CreateUserDto = {
  //     email: 'emerson_10_s',
  //     company: 'zang',
  //     customer_type: UserCustomerType.OWNER,
  //     password: '1234',
  //   };

  //   await controller.createUser(userPayload);
  //   const response = await controller.createUser(userPayload);
  // });
});
