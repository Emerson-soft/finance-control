
import type { MigrationInterface, QueryRunner } from "typeorm";

export class Client1760356226451 implements MigrationInterface {

    name?: 'Create Client';

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE client (
                id SERIAL PRIMARY KEY,
                client_name varchar(255),
                create_at timestamp DEFAULT now(),
                id_user int,
                CONSTRAINT fk_client_id_user FOREIGN KEY(id_user) REFERENCES "user" (id)
            );
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE IF EXIST client;`);
    }

}
