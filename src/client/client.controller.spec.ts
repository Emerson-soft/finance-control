import { Test, TestingModule } from '@nestjs/testing';
import { ClientController } from './client.controller';
import { ClientService } from './client.service';
import { ClientRepository } from './repository/client.repository';
import { ClientInMemoryRepository } from './repository/client-in-memory.repository';
import { CreateClientDTO } from './dto/create-client.dto';
import { Client } from './entity/client.entity';

describe('UserController', () => {
  let controller: ClientController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ClientController],
      providers: [
        ClientService,
        {
          provide: ClientRepository,
          useClass: ClientInMemoryRepository,
        },
      ],
    }).compile();

    controller = module.get(ClientController);
  });

  it('should be created a client', async () => {
    const payload: CreateClientDTO = {
      client_name: 'Emerson',
      id_user: 1,
    };

    const client = await controller.createClient(payload);

    expect(client).toBeInstanceOf(Client);
    expect(client.id).toBeGreaterThan(0);
    expect(client.client_name).toEqual(payload.client_name);
  });
});
