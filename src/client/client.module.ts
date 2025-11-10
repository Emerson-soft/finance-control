import { Module } from '@nestjs/common';
import { ClientController } from './client.controller';
import { ClientRepository } from './repository/client.repository';
import { ClientTypeormRepository } from './repository/client-typeorm.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Client } from './entity/client.entity';
import { ClientService } from './client.service';

@Module({
  imports: [TypeOrmModule.forFeature([Client])],
  providers: [
    ClientService,
    {
      provide: ClientRepository,
      useClass: ClientTypeormRepository,
    },
  ],
  controllers: [ClientController],
})
export class ClientModule {}
