import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1795938199411 implements MigrationInterface {
    name = 'InitialSchema1795938199411'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "categories" ADD "testColumn" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "categories" DROP COLUMN "testColumn"`);
    }

}
