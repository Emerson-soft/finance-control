import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { CreateClientDTO } from './dto/create-client.dto';
import { Client } from './entity/client.entity';
import { ClientService } from './client.service';

@Controller('client')
export class ClientController {
  constructor(private readonly clientService: ClientService) {}

  @Post('client')
  @HttpCode(201)
  async createClient(@Body() createClient: CreateClientDTO): Promise<Client> {
    return await this.clientService.createClient(createClient);
  }
}
