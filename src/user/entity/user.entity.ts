import { Client } from '../../client/entity/client.entity';
import { UserCustomerType } from '../../enum/user-customer-type';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn({
    type: 'int',
  })
  id: number;

  @Column()
  email: string;

  @Column()
  company: string;

  @Column({
    type: 'enum',
    enum: UserCustomerType,
    default: UserCustomerType.OWNER,
  })
  customer_type: UserCustomerType;

  @Column()
  password: string;

  @Column({
    type: 'timestamptz',
  })
  created_at: Date;

  @OneToMany(() => Client, (client) => client.id_user)
  clients: Client[];
}
