import 'dotenv/config';
import { DataSource, DataSourceOptions } from "typeorm";
import { User } from '../user/entity/user.entity';

export const typeormConfig: DataSourceOptions = {
  type: "postgres",
  url: process.env.DATABASE_URL,
  synchronize: false,
  cache: false,
  logging: ["error", "warn"],
  migrationsRun: false,
  entities: [
    User,
  ],
  migrations: [
    "src/database/migrations/*.ts"
  ],
  migrationsTransactionMode: "all"
}

export const dataSource = new DataSource(typeormConfig)