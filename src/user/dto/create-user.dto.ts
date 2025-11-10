import { IsEmail, IsNotEmpty, Length } from "class-validator"
import { UserCustomerType } from "../../enum/user-customer-type"

export class CreateUserDto {
  @Length(10, 50)
  @IsEmail()
  email: string

  @IsNotEmpty()
  @Length(3, 50)
  company: string

  @IsNotEmpty()
  @Length(3, 50)
  customer_type: UserCustomerType

  @IsNotEmpty()
  @Length(3, 50)
  password: string 
}