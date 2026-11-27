import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddAnexoUrl1728500003000 implements MigrationInterface {
  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('ALTER TABLE "tarefas" ADD "anexoUrl" character varying');
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('ALTER TABLE "tarefas" DROP COLUMN "anexoUrl"');
  }
}
