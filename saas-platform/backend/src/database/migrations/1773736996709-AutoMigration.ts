import { MigrationInterface, QueryRunner } from "typeorm";

export class AutoMigration1773736996709 implements MigrationInterface {
    name = 'AutoMigration1773736996709'

    public async up(queryRunner: QueryRunner): Promise<void> {

        // =========================
        // CLEAN OLD INDEX (SAFE)
        // =========================
        await queryRunner.query(`DROP INDEX IF EXISTS "public"."IDX_e12875dfb3b1d92d7d7c5377e2"`);

        // =========================
        // ANALYTICS TABLE
        // =========================
        await queryRunner.query(`
            CREATE TABLE "analytics" (
                "id" SERIAL NOT NULL,
                "websiteId" integer NOT NULL,
                "page" character varying NOT NULL,
                "referrer" character varying,
                "device" character varying,
                "visitorId" character varying NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_3c96dcbf1e4c57ea9e0c3144bff" PRIMARY KEY ("id")
            )
        `);

        await queryRunner.query(`CREATE INDEX "IDX_45c308210c5a014aa01c9107bc" ON "analytics" ("websiteId")`);
        await queryRunner.query(`CREATE INDEX "IDX_d09c14d08408e2125ef9cdf2ef" ON "analytics" ("visitorId")`);

        // =========================
        // USER TABLE FIX
        // =========================

        // Drop role safely
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN IF EXISTS "role"`);

        // Drop enum safely (if exists)
        await queryRunner.query(`DROP TYPE IF EXISTS "public"."user_role_enum"`);

        // Create enum FIRST ✅
        await queryRunner.query(`
            CREATE TYPE "public"."user_role_enum" AS ENUM ('admin', 'business')
        `);

        // Drop timestamps if exist
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN IF EXISTS "createdAt"`);
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN IF EXISTS "updatedAt"`);

        // Add fields back cleanly
        await queryRunner.query(`
            ALTER TABLE "user"
            ADD "role" "public"."user_role_enum" NOT NULL DEFAULT 'business'
        `);

        await queryRunner.query(`
            ALTER TABLE "user"
            ADD "createdAt" TIMESTAMP NOT NULL DEFAULT now()
        `);

        await queryRunner.query(`
            ALTER TABLE "user"
            ADD "updatedAt" TIMESTAMP NOT NULL DEFAULT now()
        `);

        // Unique email constraint
        await queryRunner.query(`
            ALTER TABLE "user"
            ADD CONSTRAINT "UQ_e12875dfb3b1d92d7d7c5377e22" UNIQUE ("email")
        `);

        await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_e12875dfb3b1d92d7d7c5377e2"
            ON "user" ("email")
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {

        await queryRunner.query(`DROP INDEX IF EXISTS "public"."IDX_e12875dfb3b1d92d7d7c5377e2"`);

        await queryRunner.query(`ALTER TABLE "user" DROP CONSTRAINT IF EXISTS "UQ_e12875dfb3b1d92d7d7c5377e22"`);

        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN IF EXISTS "updatedAt"`);
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN IF EXISTS "createdAt"`);
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN IF EXISTS "role"`);

        // Drop enum safely
        await queryRunner.query(`DROP TYPE IF EXISTS "public"."user_role_enum"`);

        // Drop analytics
        await queryRunner.query(`DROP INDEX IF EXISTS "public"."IDX_d09c14d08408e2125ef9cdf2ef"`);
        await queryRunner.query(`DROP INDEX IF EXISTS "public"."IDX_45c308210c5a014aa01c9107bc"`);
        await queryRunner.query(`DROP TABLE IF EXISTS "analytics"`);

        // Restore email index (optional)
        await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_e12875dfb3b1d92d7d7c5377e2"
            ON "user" ("email")
        `);
    }
}