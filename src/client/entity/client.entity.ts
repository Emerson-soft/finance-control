import { User } from '../../user/entity/user.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Client {
  @PrimaryGeneratedColumn({
    type: 'int',
  })
  id: number;

  @Column()
  client_name: string;

  @Column({
    type: 'timestamptz',
  })
  created_at: Date;

  @Column()
  id_user: number;

  @ManyToOne(() => User, (user) => user.clients)
  user: User;
}
