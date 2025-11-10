import { InjectRepository } from '@nestjs/typeorm';
import { CreateClientDTO } from '../dto/create-client.dto';
import { Client } from '../entity/client.entity';
import { ClientRepository } from './client.repository';
import { Repository } from 'typeorm';

export class ClientTypeormRepository implements ClientRepository {
  constructor(
    @InjectRepository(Client)
    private clientRepository: Repository<Client>,
  ) {}
  async createClient(payload: CreateClientDTO): Promise<Client> {
    return await this.clientRepository.save({
      client_name: payload.client_name,
      id_user: payload.id_user,
    });
  }

  async searchClientsByName(name: string): Promise<Client[]> {
    return await this.clientRepository
      .createQueryBuilder('c')
      .where("c.client_name like ':client'", {
        client: name,
      })
      .getMany();
  }
}
