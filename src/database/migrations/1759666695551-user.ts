import type { MigrationInterface, QueryRunner } from "typeorm";

export class User1759666695551 implements MigrationInterface {

    name?: 'Create User';

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE "user" (
                id SERIAL PRIMARY KEY,
                email VARCHAR(50) NOT NULL UNIQUE,
                company VARCHAR(50) NOT NULL,
                customer_type varchar(20) NOT NULL,
                password varchar(255) NOT NULL,
                created_at timestamp DEFAULT now()
            );
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
                DROP TABLE IF EXIST user;
            `)
    }

}
