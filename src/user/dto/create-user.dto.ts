import { UserCustomerType } from "src/enum/user-customer-type"

export class CreateUserDto {
  email: string
  company: string
  customer_type: UserCustomerType
  password: string 
}