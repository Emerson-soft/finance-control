import { CreateClientDTO } from '../dto/create-client.dto';
import { Client } from '../entity/client.entity';
import { ClientRepository } from './client.repository';

export class ClientInMemoryRepository implements ClientRepository {
  private clients: Client[] = [];

  async createClient(payload: CreateClientDTO): Promise<Client> {
    const client = new Client();
    client.client_name = payload.client_name;
    client.id_user = payload.id_user;
    client.created_at = new Date();
    client.id = new Date().getTime();

    return client;
  }

  async searchClientsByName(name: string): Promise<Client[]> {
    return this.clients.filter((client) => client.client_name.includes(name));
  }
}
