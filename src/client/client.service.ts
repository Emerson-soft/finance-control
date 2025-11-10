import { Injectable } from '@nestjs/common';
import { CreateClientDTO } from './dto/create-client.dto';
import { Client } from './entity/client.entity';
import { ClientRepository } from './repository/client.repository';

@Injectable()
export class ClientService {
  constructor(private readonly clientRepository: ClientRepository) {}

  async createClient(payload: CreateClientDTO): Promise<Client> {
    return this.clientRepository.createClient(payload);
  }
}
