import { UserCustomerType } from "../../enum/user-customer-type";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class User {
  
  @PrimaryGeneratedColumn({
    type: 'int'
  })
  id: number

  @Column()
  email: string

  @Column()
  company: string

  @Column({
    type: 'enum',
    enum: UserCustomerType,
    default: UserCustomerType.OWNER
  })
  customer_type: UserCustomerType

  @Column()
  password: string

  @Column({
    type: 'timestamptz'
  })
  created_at: Date
}