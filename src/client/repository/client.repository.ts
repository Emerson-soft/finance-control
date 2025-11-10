import { CreateClientDTO } from '../dto/create-client.dto';
import { Client } from '../entity/client.entity';

export abstract class ClientRepository {
  abstract searchClientsByName(name: string): Promise<Client[]>;
  abstract createClient(payload: CreateClientDTO): Promise<Client>;
}
