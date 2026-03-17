"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AutoMigration1773736996709 = void 0;
class AutoMigration1773736996709 {
    constructor() {
        this.name = 'AutoMigration1773736996709';
    }
    async up(queryRunner) {
        await queryRunner.query(`DROP INDEX IF EXISTS "public"."IDX_e12875dfb3b1d92d7d7c5377e2"`);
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
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN IF EXISTS "role"`);
        await queryRunner.query(`DROP TYPE IF EXISTS "public"."user_role_enum"`);
        await queryRunner.query(`
            CREATE TYPE "public"."user_role_enum" AS ENUM ('admin', 'business')
        `);
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN IF EXISTS "createdAt"`);
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN IF EXISTS "updatedAt"`);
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
        await queryRunner.query(`
            ALTER TABLE "user"
            ADD CONSTRAINT "UQ_e12875dfb3b1d92d7d7c5377e22" UNIQUE ("email")
        `);
        await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_e12875dfb3b1d92d7d7c5377e2"
            ON "user" ("email")
        `);
    }
    async down(queryRunner) {
        await queryRunner.query(`DROP INDEX IF EXISTS "public"."IDX_e12875dfb3b1d92d7d7c5377e2"`);
        await queryRunner.query(`ALTER TABLE "user" DROP CONSTRAINT IF EXISTS "UQ_e12875dfb3b1d92d7d7c5377e22"`);
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN IF EXISTS "updatedAt"`);
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN IF EXISTS "createdAt"`);
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN IF EXISTS "role"`);
        await queryRunner.query(`DROP TYPE IF EXISTS "public"."user_role_enum"`);
        await queryRunner.query(`DROP INDEX IF EXISTS "public"."IDX_d09c14d08408e2125ef9cdf2ef"`);
        await queryRunner.query(`DROP INDEX IF EXISTS "public"."IDX_45c308210c5a014aa01c9107bc"`);
        await queryRunner.query(`DROP TABLE IF EXISTS "analytics"`);
        await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_e12875dfb3b1d92d7d7c5377e2"
            ON "user" ("email")
        `);
    }
}
exports.AutoMigration1773736996709 = AutoMigration1773736996709;
//# sourceMappingURL=1773736996709-AutoMigration.js.map