import { MigrationInterface, QueryRunner } from "typeorm";

export class addRefreshToken1769883333256 implements MigrationInterface {
  name = "addRefreshToken1769883333256";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "users" ADD "refreshToken" text`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "refreshToken"`);
  }
}
