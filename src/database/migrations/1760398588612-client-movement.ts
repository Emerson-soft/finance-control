import type { MigrationInterface, QueryRunner } from "typeorm";

export class ClientMovement1760398588612 implements MigrationInterface {

    name?: 'Create Client Movement';

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE client_movement (
                id SERIAL PRIMARY KEY,
                client_id INT,
                description varchar(255),
                value DECIMAL(10,4),
                movement_day timestamp NOT NULL,
                updated_at timestamp DEFAULT NOW(),
                created_at timestamp DEFAULT NOW(),
                action varchar(50),
                CONSTRAINT fk_client_movement_id_client FOREIGN KEY(client_id) REFERENCES client (id)
            ) ;
        `)

    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            DROP TABLE IF EXISTS client_movement;    
        `)
    }

}
