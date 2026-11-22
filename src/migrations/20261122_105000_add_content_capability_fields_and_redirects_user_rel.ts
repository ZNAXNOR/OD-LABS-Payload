import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  DO $$ BEGIN
    CREATE TYPE "public"."enum_pages_blocks_content_columns_css_placeholder" AS ENUM(
      'random',
      'japanese-cloud',
      'shan-shui',
      'seigaiha-wave',
      'flow-field',
      'harmonic-guilloche',
      'matrix-grid'
    );
  EXCEPTION
    WHEN duplicate_object THEN null;
  END $$;

  DO $$ BEGIN
    CREATE TYPE "public"."enum__pages_v_blocks_content_columns_css_placeholder" AS ENUM(
      'random',
      'japanese-cloud',
      'shan-shui',
      'seigaiha-wave',
      'flow-field',
      'harmonic-guilloche',
      'matrix-grid'
    );
  EXCEPTION
    WHEN duplicate_object THEN null;
  END $$;

  DO $$ BEGIN
    CREATE TYPE "public"."enum_pages_blocks_content_default_css_placeholder" AS ENUM(
      'overview',
      'japanese-cloud',
      'shan-shui',
      'seigaiha-wave',
      'flow-field',
      'harmonic-guilloche',
      'matrix-grid'
    );
  EXCEPTION
    WHEN duplicate_object THEN null;
  END $$;

  DO $$ BEGIN
    CREATE TYPE "public"."enum__pages_v_blocks_content_default_css_placeholder" AS ENUM(
      'overview',
      'japanese-cloud',
      'shan-shui',
      'seigaiha-wave',
      'flow-field',
      'harmonic-guilloche',
      'matrix-grid'
    );
  EXCEPTION
    WHEN duplicate_object THEN null;
  END $$;

  ALTER TABLE "pages_blocks_content"
    ADD COLUMN IF NOT EXISTS "default_media_id" integer,
    ADD COLUMN IF NOT EXISTS "default_css_placeholder" "enum_pages_blocks_content_default_css_placeholder" DEFAULT 'overview';

  DO $$ BEGIN
    ALTER TABLE "pages_blocks_content"
      ADD CONSTRAINT "pages_blocks_content_default_media_id_fk"
      FOREIGN KEY ("default_media_id") REFERENCES "media"("id") ON DELETE SET NULL;
  EXCEPTION
    WHEN duplicate_object THEN null;
  END $$;

  CREATE INDEX IF NOT EXISTS "pages_blocks_content_default_media_idx"
    ON "pages_blocks_content" ("default_media_id");

  ALTER TABLE "_pages_v_blocks_content"
    ADD COLUMN IF NOT EXISTS "default_media_id" integer,
    ADD COLUMN IF NOT EXISTS "default_css_placeholder" "enum__pages_v_blocks_content_default_css_placeholder" DEFAULT 'overview';

  DO $$ BEGIN
    ALTER TABLE "_pages_v_blocks_content"
      ADD CONSTRAINT "_pages_v_blocks_content_default_media_id_fk"
      FOREIGN KEY ("default_media_id") REFERENCES "media"("id") ON DELETE SET NULL;
  EXCEPTION
    WHEN duplicate_object THEN null;
  END $$;

  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_content_default_media_idx"
    ON "_pages_v_blocks_content" ("default_media_id");

  ALTER TABLE "pages_blocks_content_columns"
    ADD COLUMN IF NOT EXISTS "media_id" integer,
    ADD COLUMN IF NOT EXISTS "css_placeholder" "enum_pages_blocks_content_columns_css_placeholder" DEFAULT 'random';

  DO $$ BEGIN
    ALTER TABLE "pages_blocks_content_columns"
      ADD CONSTRAINT "pages_blocks_content_columns_media_id_media_id_fk"
      FOREIGN KEY ("media_id") REFERENCES "media"("id") ON DELETE SET NULL;
  EXCEPTION
    WHEN duplicate_object THEN null;
  END $$;

  CREATE INDEX IF NOT EXISTS "pages_blocks_content_columns_media_idx"
    ON "pages_blocks_content_columns" ("media_id");

  ALTER TABLE "_pages_v_blocks_content_columns"
    ADD COLUMN IF NOT EXISTS "media_id" integer,
    ADD COLUMN IF NOT EXISTS "css_placeholder" "enum__pages_v_blocks_content_columns_css_placeholder" DEFAULT 'random';

  DO $$ BEGIN
    ALTER TABLE "_pages_v_blocks_content_columns"
      ADD CONSTRAINT "_pages_v_blocks_content_columns_media_id_media_id_fk"
      FOREIGN KEY ("media_id") REFERENCES "media"("id") ON DELETE SET NULL;
  EXCEPTION
    WHEN duplicate_object THEN null;
  END $$;

  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_content_columns_media_idx"
    ON "_pages_v_blocks_content_columns" ("media_id");

  ALTER TABLE "redirects_rels"
    ADD COLUMN IF NOT EXISTS "users_id" integer;

  DO $$ BEGIN
    ALTER TABLE "redirects_rels"
      ADD CONSTRAINT "redirects_rels_users_fk"
      FOREIGN KEY ("users_id") REFERENCES "users"("id") ON DELETE CASCADE;
  EXCEPTION
    WHEN duplicate_object THEN null;
  END $$;

  CREATE INDEX IF NOT EXISTS "redirects_rels_users_id_idx"
    ON "redirects_rels" ("users_id");
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  ALTER TABLE "pages_blocks_content"
    DROP CONSTRAINT IF EXISTS "pages_blocks_content_default_media_id_fk";
  DROP INDEX IF EXISTS "pages_blocks_content_default_media_idx";
  ALTER TABLE "pages_blocks_content"
    DROP COLUMN IF EXISTS "default_css_placeholder",
    DROP COLUMN IF EXISTS "default_media_id";

  ALTER TABLE "_pages_v_blocks_content"
    DROP CONSTRAINT IF EXISTS "_pages_v_blocks_content_default_media_id_fk";
  DROP INDEX IF EXISTS "_pages_v_blocks_content_default_media_idx";
  ALTER TABLE "_pages_v_blocks_content"
    DROP COLUMN IF EXISTS "default_css_placeholder",
    DROP COLUMN IF EXISTS "default_media_id";

  ALTER TABLE "pages_blocks_content_columns"
    DROP CONSTRAINT IF EXISTS "pages_blocks_content_columns_media_id_media_id_fk";
  DROP INDEX IF EXISTS "pages_blocks_content_columns_media_idx";
  ALTER TABLE "pages_blocks_content_columns"
    DROP COLUMN IF EXISTS "css_placeholder",
    DROP COLUMN IF EXISTS "media_id";

  ALTER TABLE "_pages_v_blocks_content_columns"
    DROP CONSTRAINT IF EXISTS "_pages_v_blocks_content_columns_media_id_media_id_fk";
  DROP INDEX IF EXISTS "_pages_v_blocks_content_columns_media_idx";
  ALTER TABLE "_pages_v_blocks_content_columns"
    DROP COLUMN IF EXISTS "css_placeholder",
    DROP COLUMN IF EXISTS "media_id";

  ALTER TABLE "redirects_rels"
    DROP CONSTRAINT IF EXISTS "redirects_rels_users_fk";
  DROP INDEX IF EXISTS "redirects_rels_users_id_idx";
  ALTER TABLE "redirects_rels"
    DROP COLUMN IF EXISTS "users_id";

  DROP TYPE IF EXISTS "public"."enum_pages_blocks_content_columns_css_placeholder";
  DROP TYPE IF EXISTS "public"."enum__pages_v_blocks_content_columns_css_placeholder";
  DROP TYPE IF EXISTS "public"."enum_pages_blocks_content_default_css_placeholder";
  DROP TYPE IF EXISTS "public"."enum__pages_v_blocks_content_default_css_placeholder";
  `)
}
