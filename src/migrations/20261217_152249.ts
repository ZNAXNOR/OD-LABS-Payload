import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  CREATE TYPE "public"."enum__redirects_v_version_to_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__forms_v_version_confirmation_type" AS ENUM('message', 'redirect');
  CREATE TYPE "public"."enum__forms_v_version_form_layout" AS ENUM('standard', 'multiStep');
  CREATE TYPE "public"."enum__vector_bulk_embeddings_runs_v_version_status" AS ENUM('queued', 'running', 'succeeded', 'failed', 'canceled');
  CREATE TYPE "public"."enum__vector_bulk_embeddings_batches_v_version_status" AS ENUM('queued', 'running', 'succeeded', 'failed', 'canceled', 'retried');
  CREATE TYPE "public"."enum_payload_jobs_log_parent_task_slug" AS ENUM('inline', 'payloadcms-vectorize:vectorize', 'payloadcms-vectorize:prepare-bulk-embedding', 'payloadcms-vectorize:poll-or-complete-single-batch', 'schedulePublish');
  CREATE TYPE "public"."enum_payload_llm_instructions_entity_type" AS ENUM('collection', 'global');
  CREATE TABLE "_redirects_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_from" varchar NOT NULL,
  	"version_to_type" "enum__redirects_v_version_to_type" DEFAULT 'reference',
  	"version_to_url" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  CREATE TABLE "_redirects_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"users_id" integer
  );
  CREATE TABLE "_forms_v_blocks_checkbox" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"label" varchar,
  	"width" numeric,
  	"required" boolean,
  	"default_value" boolean,
  	"placeholder" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  CREATE TABLE "_forms_v_blocks_country" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"label" varchar,
  	"width" numeric,
  	"required" boolean,
  	"placeholder" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  CREATE TABLE "_forms_v_blocks_email" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"label" varchar,
  	"width" numeric,
  	"required" boolean,
  	"placeholder" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  CREATE TABLE "_forms_v_blocks_message" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"message" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  CREATE TABLE "_forms_v_blocks_number" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"label" varchar,
  	"width" numeric,
  	"default_value" numeric,
  	"required" boolean,
  	"placeholder" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  CREATE TABLE "_forms_v_blocks_select_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "_forms_v_blocks_select" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"label" varchar,
  	"width" numeric,
  	"default_value" varchar,
  	"placeholder" varchar,
  	"required" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  CREATE TABLE "_forms_v_blocks_state" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"label" varchar,
  	"width" numeric,
  	"required" boolean,
  	"placeholder" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  CREATE TABLE "_forms_v_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"label" varchar,
  	"width" numeric,
  	"default_value" varchar,
  	"required" boolean,
  	"placeholder" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  CREATE TABLE "_forms_v_blocks_textarea" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"label" varchar,
  	"width" numeric,
  	"default_value" varchar,
  	"required" boolean,
  	"placeholder" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  CREATE TABLE "_forms_v_blocks_date" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"label" varchar,
  	"width" numeric,
  	"required" boolean,
  	"default_value" timestamp(3) with time zone,
  	"placeholder" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  CREATE TABLE "_forms_v_blocks_radio_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "_forms_v_blocks_radio" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"label" varchar,
  	"width" numeric,
  	"default_value" varchar,
  	"required" boolean,
  	"placeholder" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  CREATE TABLE "_forms_v_version_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" jsonb,
  	"_uuid" varchar
  );
  CREATE TABLE "_forms_v_version_emails" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"email_to" varchar,
  	"cc" varchar,
  	"bcc" varchar,
  	"reply_to" varchar,
  	"email_from" varchar,
  	"subject" varchar DEFAULT 'You''ve received a new message.' NOT NULL,
  	"message" jsonb,
  	"_uuid" varchar
  );
  CREATE TABLE "_forms_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar NOT NULL,
  	"version_preview_step_title" varchar DEFAULT 'Review & submit',
  	"version_preview_step_description" jsonb,
  	"version_submit_button_label" varchar,
  	"version_confirmation_type" "enum__forms_v_version_confirmation_type" DEFAULT 'message',
  	"version_confirmation_message" jsonb,
  	"version_redirect_url" varchar,
  	"version_form_layout" "enum__forms_v_version_form_layout" DEFAULT 'standard' NOT NULL,
  	"version_privacy_consent_enabled" boolean DEFAULT true,
  	"version_privacy_consent_privacy_policy_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  CREATE TABLE "_forms_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  CREATE TABLE "form_submissions_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  CREATE TABLE "_form_submissions_v_version_submission_data" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"field" varchar NOT NULL,
  	"value" varchar NOT NULL,
  	"_uuid" varchar
  );
  CREATE TABLE "_form_submissions_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_form_id" integer NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  CREATE TABLE "_form_submissions_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  CREATE TABLE "vector_bulk_embeddings_runs_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  CREATE TABLE "_vector_bulk_embeddings_runs_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_pool" varchar NOT NULL,
  	"version_embedding_version" varchar NOT NULL,
  	"version_status" "enum__vector_bulk_embeddings_runs_v_version_status" DEFAULT 'queued' NOT NULL,
  	"version_total_batches" numeric DEFAULT 0,
  	"version_inputs" numeric DEFAULT 0,
  	"version_succeeded" numeric DEFAULT 0,
  	"version_failed" numeric DEFAULT 0,
  	"version_submitted_at" timestamp(3) with time zone,
  	"version_completed_at" timestamp(3) with time zone,
  	"version_error" varchar,
  	"version_failed_chunk_data" jsonb,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  CREATE TABLE "_vector_bulk_embeddings_runs_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  CREATE TABLE "vector_bulk_embedding_input_metadata_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  CREATE TABLE "_vector_bulk_embedding_input_metadata_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_run_id" integer NOT NULL,
  	"version_batch_id" integer NOT NULL,
  	"version_input_id" varchar NOT NULL,
  	"version_text" varchar NOT NULL,
  	"version_source_collection" varchar NOT NULL,
  	"version_doc_id" varchar NOT NULL,
  	"version_chunk_index" numeric NOT NULL,
  	"version_embedding_version" varchar NOT NULL,
  	"version_extension_fields" jsonb,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  CREATE TABLE "_vector_bulk_embedding_input_metadata_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  CREATE TABLE "vector_bulk_embeddings_batches_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  CREATE TABLE "_vector_bulk_embeddings_batches_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_run_id" integer NOT NULL,
  	"version_batch_index" numeric NOT NULL,
  	"version_provider_batch_id" varchar NOT NULL,
  	"version_status" "enum__vector_bulk_embeddings_batches_v_version_status" DEFAULT 'queued' NOT NULL,
  	"version_input_count" numeric DEFAULT 0 NOT NULL,
  	"version_succeeded_count" numeric DEFAULT 0,
  	"version_failed_count" numeric DEFAULT 0,
  	"version_submitted_at" timestamp(3) with time zone,
  	"version_completed_at" timestamp(3) with time zone,
  	"version_error" varchar,
  	"version_failed_chunk_data" jsonb,
  	"version_retried_batch_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  CREATE TABLE "_vector_bulk_embeddings_batches_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  CREATE TABLE "odlabs_knowledge_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  CREATE TABLE "_odlabs_knowledge_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_source_collection" varchar NOT NULL,
  	"version_doc_id" varchar NOT NULL,
  	"version_chunk_index" numeric NOT NULL,
  	"version_chunk_text" varchar,
  	"version_embedding_version" varchar,
  	"version_page_title" varchar,
  	"version_page_slug" varchar,
  	"version_section" varchar,
  	"version_block_type" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  CREATE TABLE "_odlabs_knowledge_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  CREATE TABLE "payload_llm_instructions" (
  	"id" varchar PRIMARY KEY NOT NULL,
  	"entity_slug" varchar NOT NULL,
  	"entity_type" "enum_payload_llm_instructions_entity_type" NOT NULL,
  	"additional_instructions" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  CREATE TABLE "payload_llm_instructions_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" varchar NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  CREATE TABLE "payload_jobs_stats" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"stats" jsonb,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  ALTER TABLE "payload_folders_folder_type" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload_folders" DISABLE ROW LEVEL SECURITY;
  DROP TABLE IF EXISTS "payload_folders_folder_type" CASCADE;
  DROP TABLE IF EXISTS "payload_folders" CASCADE;
  ALTER TABLE "media" DROP CONSTRAINT IF EXISTS "media_folder_id_payload_folders_id_fk";
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_payload_folders_fk";
  DROP INDEX IF EXISTS "media_folder_idx";
  DROP INDEX IF EXISTS "media_sizes_thumbnail_sizes_thumbnail_filename_idx";
  DROP INDEX IF EXISTS "media_sizes_square_sizes_square_filename_idx";
  DROP INDEX IF EXISTS "media_sizes_small_sizes_small_filename_idx";
  DROP INDEX IF EXISTS "media_sizes_medium_sizes_medium_filename_idx";
  DROP INDEX IF EXISTS "media_sizes_large_sizes_large_filename_idx";
  DROP INDEX IF EXISTS "media_sizes_xlarge_sizes_xlarge_filename_idx";
  DROP INDEX IF EXISTS "media_sizes_og_sizes_og_filename_idx";
  DROP INDEX IF EXISTS "payload_jobs_processing_idx";
  DROP INDEX IF EXISTS "payload_locked_documents_rels_payload_folders_id_idx";
  ALTER TABLE "pages_blocks_content_columns" ALTER COLUMN "enable_link" SET DEFAULT false;
  ALTER TABLE "_pages_v_blocks_content_columns" ALTER COLUMN "enable_link" SET DEFAULT false;
  ALTER TABLE "forms_blocks_checkbox" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "forms_blocks_country" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "forms_blocks_email" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "forms_blocks_number" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "forms_blocks_select_options" ALTER COLUMN "label" DROP NOT NULL;
  ALTER TABLE "forms_blocks_select_options" ALTER COLUMN "value" DROP NOT NULL;
  ALTER TABLE "forms_blocks_select" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "forms_blocks_state" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "forms_blocks_text" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "forms_blocks_textarea" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "payload_jobs_log" ALTER COLUMN "input" SET NOT NULL;
  ALTER TABLE "redirects_rels" ADD COLUMN "users_id" integer;
  ALTER TABLE "_redirects_v" ADD CONSTRAINT "_redirects_v_parent_id_redirects_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."redirects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_redirects_v_rels" ADD CONSTRAINT "_redirects_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_redirects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_redirects_v_rels" ADD CONSTRAINT "_redirects_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_redirects_v_rels" ADD CONSTRAINT "_redirects_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_redirects_v_rels" ADD CONSTRAINT "_redirects_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_rels" ADD CONSTRAINT "forms_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_rels" ADD CONSTRAINT "forms_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_forms_v_blocks_checkbox" ADD CONSTRAINT "_forms_v_blocks_checkbox_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_forms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_forms_v_blocks_country" ADD CONSTRAINT "_forms_v_blocks_country_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_forms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_forms_v_blocks_email" ADD CONSTRAINT "_forms_v_blocks_email_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_forms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_forms_v_blocks_message" ADD CONSTRAINT "_forms_v_blocks_message_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_forms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_forms_v_blocks_number" ADD CONSTRAINT "_forms_v_blocks_number_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_forms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_forms_v_blocks_select_options" ADD CONSTRAINT "_forms_v_blocks_select_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_forms_v_blocks_select"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_forms_v_blocks_select" ADD CONSTRAINT "_forms_v_blocks_select_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_forms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_forms_v_blocks_state" ADD CONSTRAINT "_forms_v_blocks_state_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_forms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_forms_v_blocks_text" ADD CONSTRAINT "_forms_v_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_forms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_forms_v_blocks_textarea" ADD CONSTRAINT "_forms_v_blocks_textarea_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_forms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_forms_v_blocks_date" ADD CONSTRAINT "_forms_v_blocks_date_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_forms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_forms_v_blocks_radio_options" ADD CONSTRAINT "_forms_v_blocks_radio_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_forms_v_blocks_radio"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_forms_v_blocks_radio" ADD CONSTRAINT "_forms_v_blocks_radio_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_forms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_forms_v_version_steps" ADD CONSTRAINT "_forms_v_version_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_forms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_forms_v_version_emails" ADD CONSTRAINT "_forms_v_version_emails_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_forms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_forms_v" ADD CONSTRAINT "_forms_v_parent_id_forms_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_forms_v" ADD CONSTRAINT "_forms_v_version_privacy_consent_privacy_policy_id__64d26554_fk" FOREIGN KEY ("version_privacy_consent_privacy_policy_id") REFERENCES "public"."legal_pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_forms_v_rels" ADD CONSTRAINT "_forms_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_forms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_forms_v_rels" ADD CONSTRAINT "_forms_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "form_submissions_rels" ADD CONSTRAINT "form_submissions_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "form_submissions_rels" ADD CONSTRAINT "form_submissions_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_form_submissions_v_version_submission_data" ADD CONSTRAINT "_form_submissions_v_version_submission_data_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_form_submissions_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_form_submissions_v" ADD CONSTRAINT "_form_submissions_v_parent_id_form_submissions_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."form_submissions"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_form_submissions_v" ADD CONSTRAINT "_form_submissions_v_version_form_id_forms_id_fk" FOREIGN KEY ("version_form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_form_submissions_v_rels" ADD CONSTRAINT "_form_submissions_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_form_submissions_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_form_submissions_v_rels" ADD CONSTRAINT "_form_submissions_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "vector_bulk_embeddings_runs_rels" ADD CONSTRAINT "vector_bulk_embeddings_runs_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."vector_bulk_embeddings_runs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "vector_bulk_embeddings_runs_rels" ADD CONSTRAINT "vector_bulk_embeddings_runs_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_vector_bulk_embeddings_runs_v" ADD CONSTRAINT "_vector_bulk_embeddings_runs_v_parent_id_vector_bul_2cbb8c1d_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."vector_bulk_embeddings_runs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_vector_bulk_embeddings_runs_v_rels" ADD CONSTRAINT "_vector_bulk_embeddings_runs_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_vector_bulk_embeddings_runs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_vector_bulk_embeddings_runs_v_rels" ADD CONSTRAINT "_vector_bulk_embeddings_runs_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "vector_bulk_embedding_input_metadata_rels" ADD CONSTRAINT "vector_bulk_embedding_input_metadata_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."vector_bulk_embedding_input_metadata"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "vector_bulk_embedding_input_metadata_rels" ADD CONSTRAINT "vector_bulk_embedding_input_metadata_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_vector_bulk_embedding_input_metadata_v" ADD CONSTRAINT "_vector_bulk_embedding_input_metadata_v_parent_id_v_92fae2ad_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."vector_bulk_embedding_input_metadata"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_vector_bulk_embedding_input_metadata_v" ADD CONSTRAINT "_vector_bulk_embedding_input_metadata_v_version_run_e6251544_fk" FOREIGN KEY ("version_run_id") REFERENCES "public"."vector_bulk_embeddings_runs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_vector_bulk_embedding_input_metadata_v" ADD CONSTRAINT "_vector_bulk_embedding_input_metadata_v_version_bat_aa545977_fk" FOREIGN KEY ("version_batch_id") REFERENCES "public"."vector_bulk_embeddings_batches"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_vector_bulk_embedding_input_metadata_v_rels" ADD CONSTRAINT "_vector_bulk_embedding_input_metadata_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_vector_bulk_embedding_input_metadata_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_vector_bulk_embedding_input_metadata_v_rels" ADD CONSTRAINT "_vector_bulk_embedding_input_metadata_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "vector_bulk_embeddings_batches_rels" ADD CONSTRAINT "vector_bulk_embeddings_batches_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."vector_bulk_embeddings_batches"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "vector_bulk_embeddings_batches_rels" ADD CONSTRAINT "vector_bulk_embeddings_batches_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_vector_bulk_embeddings_batches_v" ADD CONSTRAINT "_vector_bulk_embeddings_batches_v_parent_id_vector__a71c127b_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."vector_bulk_embeddings_batches"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_vector_bulk_embeddings_batches_v" ADD CONSTRAINT "_vector_bulk_embeddings_batches_v_version_run_id_ve_231f2a09_fk" FOREIGN KEY ("version_run_id") REFERENCES "public"."vector_bulk_embeddings_runs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_vector_bulk_embeddings_batches_v" ADD CONSTRAINT "_vector_bulk_embeddings_batches_v_version_retried_b_5a18f8c4_fk" FOREIGN KEY ("version_retried_batch_id") REFERENCES "public"."vector_bulk_embeddings_batches"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_vector_bulk_embeddings_batches_v_rels" ADD CONSTRAINT "_vector_bulk_embeddings_batches_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_vector_bulk_embeddings_batches_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_vector_bulk_embeddings_batches_v_rels" ADD CONSTRAINT "_vector_bulk_embeddings_batches_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odlabs_knowledge_rels" ADD CONSTRAINT "odlabs_knowledge_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."odlabs_knowledge"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odlabs_knowledge_rels" ADD CONSTRAINT "odlabs_knowledge_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_odlabs_knowledge_v" ADD CONSTRAINT "_odlabs_knowledge_v_parent_id_odlabs_knowledge_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."odlabs_knowledge"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_odlabs_knowledge_v_rels" ADD CONSTRAINT "_odlabs_knowledge_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_odlabs_knowledge_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_odlabs_knowledge_v_rels" ADD CONSTRAINT "_odlabs_knowledge_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_llm_instructions_rels" ADD CONSTRAINT "payload_llm_instructions_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_llm_instructions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_llm_instructions_rels" ADD CONSTRAINT "payload_llm_instructions_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_socials_contact_actions" ADD CONSTRAINT "contact_socials_contact_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contact_socials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_socials_social_links" ADD CONSTRAINT "contact_socials_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contact_socials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_socials_rels" ADD CONSTRAINT "contact_socials_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."contact_socials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_socials_rels" ADD CONSTRAINT "contact_socials_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_socials_rels" ADD CONSTRAINT "contact_socials_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "_redirects_v_parent_idx" ON "_redirects_v" USING btree ("parent_id");
  CREATE INDEX "_redirects_v_version_version_from_idx" ON "_redirects_v" USING btree ("version_from");
  CREATE INDEX "_redirects_v_version_version_updated_at_idx" ON "_redirects_v" USING btree ("version_updated_at");
  CREATE INDEX "_redirects_v_version_version_created_at_idx" ON "_redirects_v" USING btree ("version_created_at");
  CREATE INDEX "_redirects_v_created_at_idx" ON "_redirects_v" USING btree ("created_at");
  CREATE INDEX "_redirects_v_updated_at_idx" ON "_redirects_v" USING btree ("updated_at");
  CREATE INDEX "_redirects_v_rels_order_idx" ON "_redirects_v_rels" USING btree ("order");
  CREATE INDEX "_redirects_v_rels_parent_idx" ON "_redirects_v_rels" USING btree ("parent_id");
  CREATE INDEX "_redirects_v_rels_path_idx" ON "_redirects_v_rels" USING btree ("path");
  CREATE INDEX "_redirects_v_rels_pages_id_idx" ON "_redirects_v_rels" USING btree ("pages_id");
  CREATE INDEX "_redirects_v_rels_posts_id_idx" ON "_redirects_v_rels" USING btree ("posts_id");
  CREATE INDEX "_redirects_v_rels_users_id_idx" ON "_redirects_v_rels" USING btree ("users_id");
  CREATE INDEX "forms_rels_users_id_idx" ON "forms_rels" USING btree ("users_id");
  CREATE INDEX "_forms_v_blocks_checkbox_order_idx" ON "_forms_v_blocks_checkbox" USING btree ("_order");
  CREATE INDEX "_forms_v_blocks_checkbox_parent_id_idx" ON "_forms_v_blocks_checkbox" USING btree ("_parent_id");
  CREATE INDEX "_forms_v_blocks_checkbox_path_idx" ON "_forms_v_blocks_checkbox" USING btree ("_path");
  CREATE INDEX "_forms_v_blocks_country_order_idx" ON "_forms_v_blocks_country" USING btree ("_order");
  CREATE INDEX "_forms_v_blocks_country_parent_id_idx" ON "_forms_v_blocks_country" USING btree ("_parent_id");
  CREATE INDEX "_forms_v_blocks_country_path_idx" ON "_forms_v_blocks_country" USING btree ("_path");
  CREATE INDEX "_forms_v_blocks_email_order_idx" ON "_forms_v_blocks_email" USING btree ("_order");
  CREATE INDEX "_forms_v_blocks_email_parent_id_idx" ON "_forms_v_blocks_email" USING btree ("_parent_id");
  CREATE INDEX "_forms_v_blocks_email_path_idx" ON "_forms_v_blocks_email" USING btree ("_path");
  CREATE INDEX "_forms_v_blocks_message_order_idx" ON "_forms_v_blocks_message" USING btree ("_order");
  CREATE INDEX "_forms_v_blocks_message_parent_id_idx" ON "_forms_v_blocks_message" USING btree ("_parent_id");
  CREATE INDEX "_forms_v_blocks_message_path_idx" ON "_forms_v_blocks_message" USING btree ("_path");
  CREATE INDEX "_forms_v_blocks_number_order_idx" ON "_forms_v_blocks_number" USING btree ("_order");
  CREATE INDEX "_forms_v_blocks_number_parent_id_idx" ON "_forms_v_blocks_number" USING btree ("_parent_id");
  CREATE INDEX "_forms_v_blocks_number_path_idx" ON "_forms_v_blocks_number" USING btree ("_path");
  CREATE INDEX "_forms_v_blocks_select_options_order_idx" ON "_forms_v_blocks_select_options" USING btree ("_order");
  CREATE INDEX "_forms_v_blocks_select_options_parent_id_idx" ON "_forms_v_blocks_select_options" USING btree ("_parent_id");
  CREATE INDEX "_forms_v_blocks_select_order_idx" ON "_forms_v_blocks_select" USING btree ("_order");
  CREATE INDEX "_forms_v_blocks_select_parent_id_idx" ON "_forms_v_blocks_select" USING btree ("_parent_id");
  CREATE INDEX "_forms_v_blocks_select_path_idx" ON "_forms_v_blocks_select" USING btree ("_path");
  CREATE INDEX "_forms_v_blocks_state_order_idx" ON "_forms_v_blocks_state" USING btree ("_order");
  CREATE INDEX "_forms_v_blocks_state_parent_id_idx" ON "_forms_v_blocks_state" USING btree ("_parent_id");
  CREATE INDEX "_forms_v_blocks_state_path_idx" ON "_forms_v_blocks_state" USING btree ("_path");
  CREATE INDEX "_forms_v_blocks_text_order_idx" ON "_forms_v_blocks_text" USING btree ("_order");
  CREATE INDEX "_forms_v_blocks_text_parent_id_idx" ON "_forms_v_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "_forms_v_blocks_text_path_idx" ON "_forms_v_blocks_text" USING btree ("_path");
  CREATE INDEX "_forms_v_blocks_textarea_order_idx" ON "_forms_v_blocks_textarea" USING btree ("_order");
  CREATE INDEX "_forms_v_blocks_textarea_parent_id_idx" ON "_forms_v_blocks_textarea" USING btree ("_parent_id");
  CREATE INDEX "_forms_v_blocks_textarea_path_idx" ON "_forms_v_blocks_textarea" USING btree ("_path");
  CREATE INDEX "_forms_v_blocks_date_order_idx" ON "_forms_v_blocks_date" USING btree ("_order");
  CREATE INDEX "_forms_v_blocks_date_parent_id_idx" ON "_forms_v_blocks_date" USING btree ("_parent_id");
  CREATE INDEX "_forms_v_blocks_date_path_idx" ON "_forms_v_blocks_date" USING btree ("_path");
  CREATE INDEX "_forms_v_blocks_radio_options_order_idx" ON "_forms_v_blocks_radio_options" USING btree ("_order");
  CREATE INDEX "_forms_v_blocks_radio_options_parent_id_idx" ON "_forms_v_blocks_radio_options" USING btree ("_parent_id");
  CREATE INDEX "_forms_v_blocks_radio_order_idx" ON "_forms_v_blocks_radio" USING btree ("_order");
  CREATE INDEX "_forms_v_blocks_radio_parent_id_idx" ON "_forms_v_blocks_radio" USING btree ("_parent_id");
  CREATE INDEX "_forms_v_blocks_radio_path_idx" ON "_forms_v_blocks_radio" USING btree ("_path");
  CREATE INDEX "_forms_v_version_steps_order_idx" ON "_forms_v_version_steps" USING btree ("_order");
  CREATE INDEX "_forms_v_version_steps_parent_id_idx" ON "_forms_v_version_steps" USING btree ("_parent_id");
  CREATE INDEX "_forms_v_version_emails_order_idx" ON "_forms_v_version_emails" USING btree ("_order");
  CREATE INDEX "_forms_v_version_emails_parent_id_idx" ON "_forms_v_version_emails" USING btree ("_parent_id");
  CREATE INDEX "_forms_v_parent_idx" ON "_forms_v" USING btree ("parent_id");
  CREATE INDEX "_forms_v_version_privacy_consent_version_privacy_consent_idx" ON "_forms_v" USING btree ("version_privacy_consent_privacy_policy_id");
  CREATE INDEX "_forms_v_version_version_updated_at_idx" ON "_forms_v" USING btree ("version_updated_at");
  CREATE INDEX "_forms_v_version_version_created_at_idx" ON "_forms_v" USING btree ("version_created_at");
  CREATE INDEX "_forms_v_created_at_idx" ON "_forms_v" USING btree ("created_at");
  CREATE INDEX "_forms_v_updated_at_idx" ON "_forms_v" USING btree ("updated_at");
  CREATE INDEX "_forms_v_rels_order_idx" ON "_forms_v_rels" USING btree ("order");
  CREATE INDEX "_forms_v_rels_parent_idx" ON "_forms_v_rels" USING btree ("parent_id");
  CREATE INDEX "_forms_v_rels_path_idx" ON "_forms_v_rels" USING btree ("path");
  CREATE INDEX "_forms_v_rels_users_id_idx" ON "_forms_v_rels" USING btree ("users_id");
  CREATE INDEX "form_submissions_rels_order_idx" ON "form_submissions_rels" USING btree ("order");
  CREATE INDEX "form_submissions_rels_parent_idx" ON "form_submissions_rels" USING btree ("parent_id");
  CREATE INDEX "form_submissions_rels_path_idx" ON "form_submissions_rels" USING btree ("path");
  CREATE INDEX "form_submissions_rels_users_id_idx" ON "form_submissions_rels" USING btree ("users_id");
  CREATE INDEX "_form_submissions_v_version_submission_data_order_idx" ON "_form_submissions_v_version_submission_data" USING btree ("_order");
  CREATE INDEX "_form_submissions_v_version_submission_data_parent_id_idx" ON "_form_submissions_v_version_submission_data" USING btree ("_parent_id");
  CREATE INDEX "_form_submissions_v_parent_idx" ON "_form_submissions_v" USING btree ("parent_id");
  CREATE INDEX "_form_submissions_v_version_version_form_idx" ON "_form_submissions_v" USING btree ("version_form_id");
  CREATE INDEX "_form_submissions_v_version_version_updated_at_idx" ON "_form_submissions_v" USING btree ("version_updated_at");
  CREATE INDEX "_form_submissions_v_version_version_created_at_idx" ON "_form_submissions_v" USING btree ("version_created_at");
  CREATE INDEX "_form_submissions_v_created_at_idx" ON "_form_submissions_v" USING btree ("created_at");
  CREATE INDEX "_form_submissions_v_updated_at_idx" ON "_form_submissions_v" USING btree ("updated_at");
  CREATE INDEX "_form_submissions_v_rels_order_idx" ON "_form_submissions_v_rels" USING btree ("order");
  CREATE INDEX "_form_submissions_v_rels_parent_idx" ON "_form_submissions_v_rels" USING btree ("parent_id");
  CREATE INDEX "_form_submissions_v_rels_path_idx" ON "_form_submissions_v_rels" USING btree ("path");
  CREATE INDEX "_form_submissions_v_rels_users_id_idx" ON "_form_submissions_v_rels" USING btree ("users_id");
  CREATE INDEX "vector_bulk_embeddings_runs_rels_order_idx" ON "vector_bulk_embeddings_runs_rels" USING btree ("order");
  CREATE INDEX "vector_bulk_embeddings_runs_rels_parent_idx" ON "vector_bulk_embeddings_runs_rels" USING btree ("parent_id");
  CREATE INDEX "vector_bulk_embeddings_runs_rels_path_idx" ON "vector_bulk_embeddings_runs_rels" USING btree ("path");
  CREATE INDEX "vector_bulk_embeddings_runs_rels_users_id_idx" ON "vector_bulk_embeddings_runs_rels" USING btree ("users_id");
  CREATE INDEX "_vector_bulk_embeddings_runs_v_parent_idx" ON "_vector_bulk_embeddings_runs_v" USING btree ("parent_id");
  CREATE INDEX "_vector_bulk_embeddings_runs_v_version_version_updated_a_idx" ON "_vector_bulk_embeddings_runs_v" USING btree ("version_updated_at");
  CREATE INDEX "_vector_bulk_embeddings_runs_v_version_version_created_a_idx" ON "_vector_bulk_embeddings_runs_v" USING btree ("version_created_at");
  CREATE INDEX "_vector_bulk_embeddings_runs_v_created_at_idx" ON "_vector_bulk_embeddings_runs_v" USING btree ("created_at");
  CREATE INDEX "_vector_bulk_embeddings_runs_v_updated_at_idx" ON "_vector_bulk_embeddings_runs_v" USING btree ("updated_at");
  CREATE INDEX "version_pool_idx" ON "_vector_bulk_embeddings_runs_v" USING btree ("version_pool");
  CREATE INDEX "version_status_idx" ON "_vector_bulk_embeddings_runs_v" USING btree ("version_status");
  CREATE INDEX "_vector_bulk_embeddings_runs_v_rels_order_idx" ON "_vector_bulk_embeddings_runs_v_rels" USING btree ("order");
  CREATE INDEX "_vector_bulk_embeddings_runs_v_rels_parent_idx" ON "_vector_bulk_embeddings_runs_v_rels" USING btree ("parent_id");
  CREATE INDEX "_vector_bulk_embeddings_runs_v_rels_path_idx" ON "_vector_bulk_embeddings_runs_v_rels" USING btree ("path");
  CREATE INDEX "_vector_bulk_embeddings_runs_v_rels_users_id_idx" ON "_vector_bulk_embeddings_runs_v_rels" USING btree ("users_id");
  CREATE INDEX "vector_bulk_embedding_input_metadata_rels_order_idx" ON "vector_bulk_embedding_input_metadata_rels" USING btree ("order");
  CREATE INDEX "vector_bulk_embedding_input_metadata_rels_parent_idx" ON "vector_bulk_embedding_input_metadata_rels" USING btree ("parent_id");
  CREATE INDEX "vector_bulk_embedding_input_metadata_rels_path_idx" ON "vector_bulk_embedding_input_metadata_rels" USING btree ("path");
  CREATE INDEX "vector_bulk_embedding_input_metadata_rels_users_id_idx" ON "vector_bulk_embedding_input_metadata_rels" USING btree ("users_id");
  CREATE INDEX "_vector_bulk_embedding_input_metadata_v_parent_idx" ON "_vector_bulk_embedding_input_metadata_v" USING btree ("parent_id");
  CREATE INDEX "_vector_bulk_embedding_input_metadata_v_version_version__idx" ON "_vector_bulk_embedding_input_metadata_v" USING btree ("version_run_id");
  CREATE INDEX "_vector_bulk_embedding_input_metadata_v_version_versio_1_idx" ON "_vector_bulk_embedding_input_metadata_v" USING btree ("version_batch_id");
  CREATE INDEX "_vector_bulk_embedding_input_metadata_v_version_versio_2_idx" ON "_vector_bulk_embedding_input_metadata_v" USING btree ("version_updated_at");
  CREATE INDEX "_vector_bulk_embedding_input_metadata_v_version_versio_3_idx" ON "_vector_bulk_embedding_input_metadata_v" USING btree ("version_created_at");
  CREATE INDEX "_vector_bulk_embedding_input_metadata_v_created_at_idx" ON "_vector_bulk_embedding_input_metadata_v" USING btree ("created_at");
  CREATE INDEX "_vector_bulk_embedding_input_metadata_v_updated_at_idx" ON "_vector_bulk_embedding_input_metadata_v" USING btree ("updated_at");
  CREATE INDEX "version_run_version_inputId_idx" ON "_vector_bulk_embedding_input_metadata_v" USING btree ("version_run_id","version_input_id");
  CREATE INDEX "version_run_idx" ON "_vector_bulk_embedding_input_metadata_v" USING btree ("version_run_id");
  CREATE INDEX "version_batch_idx" ON "_vector_bulk_embedding_input_metadata_v" USING btree ("version_batch_id");
  CREATE INDEX "version_sourceCollection_version_docId_idx" ON "_vector_bulk_embedding_input_metadata_v" USING btree ("version_source_collection","version_doc_id");
  CREATE INDEX "_vector_bulk_embedding_input_metadata_v_rels_order_idx" ON "_vector_bulk_embedding_input_metadata_v_rels" USING btree ("order");
  CREATE INDEX "_vector_bulk_embedding_input_metadata_v_rels_parent_idx" ON "_vector_bulk_embedding_input_metadata_v_rels" USING btree ("parent_id");
  CREATE INDEX "_vector_bulk_embedding_input_metadata_v_rels_path_idx" ON "_vector_bulk_embedding_input_metadata_v_rels" USING btree ("path");
  CREATE INDEX "_vector_bulk_embedding_input_metadata_v_rels_users_id_idx" ON "_vector_bulk_embedding_input_metadata_v_rels" USING btree ("users_id");
  CREATE INDEX "vector_bulk_embeddings_batches_rels_order_idx" ON "vector_bulk_embeddings_batches_rels" USING btree ("order");
  CREATE INDEX "vector_bulk_embeddings_batches_rels_parent_idx" ON "vector_bulk_embeddings_batches_rels" USING btree ("parent_id");
  CREATE INDEX "vector_bulk_embeddings_batches_rels_path_idx" ON "vector_bulk_embeddings_batches_rels" USING btree ("path");
  CREATE INDEX "vector_bulk_embeddings_batches_rels_users_id_idx" ON "vector_bulk_embeddings_batches_rels" USING btree ("users_id");
  CREATE INDEX "_vector_bulk_embeddings_batches_v_parent_idx" ON "_vector_bulk_embeddings_batches_v" USING btree ("parent_id");
  CREATE INDEX "_vector_bulk_embeddings_batches_v_version_version_run_idx" ON "_vector_bulk_embeddings_batches_v" USING btree ("version_run_id");
  CREATE INDEX "_vector_bulk_embeddings_batches_v_version_version_retrie_idx" ON "_vector_bulk_embeddings_batches_v" USING btree ("version_retried_batch_id");
  CREATE INDEX "_vector_bulk_embeddings_batches_v_version_version_update_idx" ON "_vector_bulk_embeddings_batches_v" USING btree ("version_updated_at");
  CREATE INDEX "_vector_bulk_embeddings_batches_v_version_version_create_idx" ON "_vector_bulk_embeddings_batches_v" USING btree ("version_created_at");
  CREATE INDEX "_vector_bulk_embeddings_batches_v_created_at_idx" ON "_vector_bulk_embeddings_batches_v" USING btree ("created_at");
  CREATE INDEX "_vector_bulk_embeddings_batches_v_updated_at_idx" ON "_vector_bulk_embeddings_batches_v" USING btree ("updated_at");
  CREATE INDEX "version_run_1_idx" ON "_vector_bulk_embeddings_batches_v" USING btree ("version_run_id");
  CREATE INDEX "version_providerBatchId_idx" ON "_vector_bulk_embeddings_batches_v" USING btree ("version_provider_batch_id");
  CREATE INDEX "version_status_1_idx" ON "_vector_bulk_embeddings_batches_v" USING btree ("version_status");
  CREATE INDEX "_vector_bulk_embeddings_batches_v_rels_order_idx" ON "_vector_bulk_embeddings_batches_v_rels" USING btree ("order");
  CREATE INDEX "_vector_bulk_embeddings_batches_v_rels_parent_idx" ON "_vector_bulk_embeddings_batches_v_rels" USING btree ("parent_id");
  CREATE INDEX "_vector_bulk_embeddings_batches_v_rels_path_idx" ON "_vector_bulk_embeddings_batches_v_rels" USING btree ("path");
  CREATE INDEX "_vector_bulk_embeddings_batches_v_rels_users_id_idx" ON "_vector_bulk_embeddings_batches_v_rels" USING btree ("users_id");
  CREATE INDEX "odlabs_knowledge_rels_order_idx" ON "odlabs_knowledge_rels" USING btree ("order");
  CREATE INDEX "odlabs_knowledge_rels_parent_idx" ON "odlabs_knowledge_rels" USING btree ("parent_id");
  CREATE INDEX "odlabs_knowledge_rels_path_idx" ON "odlabs_knowledge_rels" USING btree ("path");
  CREATE INDEX "odlabs_knowledge_rels_users_id_idx" ON "odlabs_knowledge_rels" USING btree ("users_id");
  CREATE INDEX "_odlabs_knowledge_v_parent_idx" ON "_odlabs_knowledge_v" USING btree ("parent_id");
  CREATE INDEX "_odlabs_knowledge_v_version_version_updated_at_idx" ON "_odlabs_knowledge_v" USING btree ("version_updated_at");
  CREATE INDEX "_odlabs_knowledge_v_version_version_created_at_idx" ON "_odlabs_knowledge_v" USING btree ("version_created_at");
  CREATE INDEX "_odlabs_knowledge_v_created_at_idx" ON "_odlabs_knowledge_v" USING btree ("created_at");
  CREATE INDEX "_odlabs_knowledge_v_updated_at_idx" ON "_odlabs_knowledge_v" USING btree ("updated_at");
  CREATE INDEX "version_sourceCollection_version_docId_1_idx" ON "_odlabs_knowledge_v" USING btree ("version_source_collection","version_doc_id");
  CREATE INDEX "_odlabs_knowledge_v_rels_order_idx" ON "_odlabs_knowledge_v_rels" USING btree ("order");
  CREATE INDEX "_odlabs_knowledge_v_rels_parent_idx" ON "_odlabs_knowledge_v_rels" USING btree ("parent_id");
  CREATE INDEX "_odlabs_knowledge_v_rels_path_idx" ON "_odlabs_knowledge_v_rels" USING btree ("path");
  CREATE INDEX "_odlabs_knowledge_v_rels_users_id_idx" ON "_odlabs_knowledge_v_rels" USING btree ("users_id");
  CREATE INDEX "payload_llm_instructions_entity_slug_idx" ON "payload_llm_instructions" USING btree ("entity_slug");
  CREATE INDEX "payload_llm_instructions_updated_at_idx" ON "payload_llm_instructions" USING btree ("updated_at");
  CREATE INDEX "payload_llm_instructions_created_at_idx" ON "payload_llm_instructions" USING btree ("created_at");
  CREATE INDEX "payload_llm_instructions_rels_order_idx" ON "payload_llm_instructions_rels" USING btree ("order");
  CREATE INDEX "payload_llm_instructions_rels_parent_idx" ON "payload_llm_instructions_rels" USING btree ("parent_id");
  CREATE INDEX "payload_llm_instructions_rels_path_idx" ON "payload_llm_instructions_rels" USING btree ("path");
  CREATE INDEX "payload_llm_instructions_rels_users_id_idx" ON "payload_llm_instructions_rels" USING btree ("users_id");
  CREATE INDEX "contact_socials_rels_parent_idx" ON "contact_socials_rels" USING btree ("parent_id");
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms" ADD CONSTRAINT "forms_privacy_consent_privacy_policy_id_legal_pages_id_fk" FOREIGN KEY ("privacy_consent_privacy_policy_id") REFERENCES "public"."legal_pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "vector_bulk_embedding_input_metadata" ADD CONSTRAINT "vector_bulk_embedding_input_metadata_run_id_vector__bff5ceb3_fk" FOREIGN KEY ("run_id") REFERENCES "public"."vector_bulk_embeddings_runs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "vector_bulk_embedding_input_metadata" ADD CONSTRAINT "vector_bulk_embedding_input_metadata_batch_id_vecto_62ebb73a_fk" FOREIGN KEY ("batch_id") REFERENCES "public"."vector_bulk_embeddings_batches"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "vector_bulk_embeddings_batches" ADD CONSTRAINT "vector_bulk_embeddings_batches_run_id_vector_bulk_e_06b6616a_fk" FOREIGN KEY ("run_id") REFERENCES "public"."vector_bulk_embeddings_runs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "vector_bulk_embeddings_batches" ADD CONSTRAINT "vector_bulk_embeddings_batches_retried_batch_id_vec_51b63bb1_fk" FOREIGN KEY ("retried_batch_id") REFERENCES "public"."vector_bulk_embeddings_batches"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "media_original_original_filename_idx" ON "media" USING btree ("original_filename");
  CREATE INDEX "media_variants_thumbnail_variants_thumbnail_filename_idx" ON "media" USING btree ("variants_thumbnail_filename");
  CREATE INDEX "media_variants_square_variants_square_filename_idx" ON "media" USING btree ("variants_square_filename");
  CREATE INDEX "media_variants_small_variants_small_filename_idx" ON "media" USING btree ("variants_small_filename");
  CREATE INDEX "media_variants_medium_variants_medium_filename_idx" ON "media" USING btree ("variants_medium_filename");
  CREATE INDEX "media_variants_large_variants_large_filename_idx" ON "media" USING btree ("variants_large_filename");
  CREATE INDEX "media_variants_xlarge_variants_xlarge_filename_idx" ON "media" USING btree ("variants_xlarge_filename");
  CREATE INDEX "media_variants_og_variants_og_filename_idx" ON "media" USING btree ("variants_og_filename");
  CREATE INDEX "redirects_rels_users_id_idx" ON "redirects_rels" USING btree ("users_id");
  CREATE INDEX "forms_privacy_consent_privacy_consent_privacy_policy_idx" ON "forms" USING btree ("privacy_consent_privacy_policy_id");
  CREATE INDEX "payload_jobs_concurrency_key_idx" ON "payload_jobs" USING btree ("concurrency_key");
  ALTER TABLE "pages" DROP COLUMN IF EXISTS "generate_slug";
  ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_generate_slug";
  ALTER TABLE "posts" DROP COLUMN IF EXISTS "generate_slug";
  ALTER TABLE "_posts_v" DROP COLUMN IF EXISTS "version_generate_slug";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "folder_id";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_thumbnail_url";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_thumbnail_width";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_thumbnail_height";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_thumbnail_mime_type";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_thumbnail_filesize";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_thumbnail_filename";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_square_url";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_square_width";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_square_height";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_square_mime_type";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_square_filesize";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_square_filename";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_small_url";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_small_width";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_small_height";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_small_mime_type";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_small_filesize";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_small_filename";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_medium_url";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_medium_width";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_medium_height";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_medium_mime_type";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_medium_filesize";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_medium_filename";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_large_url";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_large_width";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_large_height";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_large_mime_type";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_large_filesize";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_large_filename";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_xlarge_url";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_xlarge_width";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_xlarge_height";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_xlarge_mime_type";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_xlarge_filesize";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_xlarge_filename";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_og_url";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_og_width";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_og_height";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_og_mime_type";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_og_filesize";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_og_filename";
  ALTER TABLE "categories" DROP COLUMN IF EXISTS "generate_slug";
  ALTER TABLE "payload_jobs" DROP COLUMN IF EXISTS "processing";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "payload_folders_id";
  DROP TYPE IF EXISTS "public"."enum_payload_folders_folder_type";
  `)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_payload_folders_folder_type" AS ENUM('media');
  CREATE TABLE "payload_folders_folder_type" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_payload_folders_folder_type",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload_folders" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"folder_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "pages_blocks_content_link_group" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_form_block_multi_forms" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_ai_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_cal_booking_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_cal_booking" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_content_link_group" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_form_block_multi_forms" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_ai_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_cal_booking_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_cal_booking" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "legal_pages_embed_scripts_attributes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "legal_pages_embed_scripts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "legal_pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_legal_pages_v_version_embed_scripts_attributes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_legal_pages_v_version_embed_scripts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_legal_pages_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_redirects_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_redirects_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forms_blocks_date" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forms_blocks_radio_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forms_blocks_radio" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forms_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forms_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_forms_v_blocks_checkbox" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_forms_v_blocks_country" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_forms_v_blocks_email" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_forms_v_blocks_message" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_forms_v_blocks_number" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_forms_v_blocks_select_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_forms_v_blocks_select" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_forms_v_blocks_state" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_forms_v_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_forms_v_blocks_textarea" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_forms_v_blocks_date" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_forms_v_blocks_radio_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_forms_v_blocks_radio" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_forms_v_version_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_forms_v_version_emails" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_forms_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_forms_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "form_submissions_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_form_submissions_v_version_submission_data" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_form_submissions_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_form_submissions_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "vector_bulk_embeddings_runs_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_vector_bulk_embeddings_runs_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_vector_bulk_embeddings_runs_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "vector_bulk_embedding_input_metadata_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_vector_bulk_embedding_input_metadata_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_vector_bulk_embedding_input_metadata_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "vector_bulk_embeddings_batches_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_vector_bulk_embeddings_batches_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_vector_bulk_embeddings_batches_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "odlabs_knowledge_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_odlabs_knowledge_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_odlabs_knowledge_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload_llm_instructions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload_llm_instructions_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contact_socials_contact_actions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contact_socials_social_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contact_socials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contact_socials_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload_jobs_stats" DISABLE ROW LEVEL SECURITY;
  DROP TABLE IF EXISTS "pages_blocks_content_link_group" CASCADE;
  DROP TABLE IF EXISTS "pages_blocks_form_block_multi_forms" CASCADE;
  DROP TABLE IF EXISTS "pages_blocks_ai_block" CASCADE;
  DROP TABLE IF EXISTS "pages_blocks_cal_booking_options" CASCADE;
  DROP TABLE IF EXISTS "pages_blocks_cal_booking" CASCADE;
  DROP TABLE IF EXISTS "pages_texts" CASCADE;
  DROP TABLE IF EXISTS "_pages_v_blocks_content_link_group" CASCADE;
  DROP TABLE IF EXISTS "_pages_v_blocks_form_block_multi_forms" CASCADE;
  DROP TABLE IF EXISTS "_pages_v_blocks_ai_block" CASCADE;
  DROP TABLE IF EXISTS "_pages_v_blocks_cal_booking_options" CASCADE;
  DROP TABLE IF EXISTS "_pages_v_blocks_cal_booking" CASCADE;
  DROP TABLE IF EXISTS "_pages_v_texts" CASCADE;
  DROP TABLE IF EXISTS "legal_pages_embed_scripts_attributes" CASCADE;
  DROP TABLE IF EXISTS "legal_pages_embed_scripts" CASCADE;
  DROP TABLE IF EXISTS "legal_pages" CASCADE;
  DROP TABLE IF EXISTS "_legal_pages_v_version_embed_scripts_attributes" CASCADE;
  DROP TABLE IF EXISTS "_legal_pages_v_version_embed_scripts" CASCADE;
  DROP TABLE IF EXISTS "_legal_pages_v" CASCADE;
  DROP TABLE IF EXISTS "_redirects_v" CASCADE;
  DROP TABLE IF EXISTS "_redirects_v_rels" CASCADE;
  DROP TABLE IF EXISTS "forms_blocks_date" CASCADE;
  DROP TABLE IF EXISTS "forms_blocks_radio_options" CASCADE;
  DROP TABLE IF EXISTS "forms_blocks_radio" CASCADE;
  DROP TABLE IF EXISTS "forms_steps" CASCADE;
  DROP TABLE IF EXISTS "forms_rels" CASCADE;
  DROP TABLE IF EXISTS "_forms_v_blocks_checkbox" CASCADE;
  DROP TABLE IF EXISTS "_forms_v_blocks_country" CASCADE;
  DROP TABLE IF EXISTS "_forms_v_blocks_email" CASCADE;
  DROP TABLE IF EXISTS "_forms_v_blocks_message" CASCADE;
  DROP TABLE IF EXISTS "_forms_v_blocks_number" CASCADE;
  DROP TABLE IF EXISTS "_forms_v_blocks_select_options" CASCADE;
  DROP TABLE IF EXISTS "_forms_v_blocks_select" CASCADE;
  DROP TABLE IF EXISTS "_forms_v_blocks_state" CASCADE;
  DROP TABLE IF EXISTS "_forms_v_blocks_text" CASCADE;
  DROP TABLE IF EXISTS "_forms_v_blocks_textarea" CASCADE;
  DROP TABLE IF EXISTS "_forms_v_blocks_date" CASCADE;
  DROP TABLE IF EXISTS "_forms_v_blocks_radio_options" CASCADE;
  DROP TABLE IF EXISTS "_forms_v_blocks_radio" CASCADE;
  DROP TABLE IF EXISTS "_forms_v_version_steps" CASCADE;
  DROP TABLE IF EXISTS "_forms_v_version_emails" CASCADE;
  DROP TABLE IF EXISTS "_forms_v" CASCADE;
  DROP TABLE IF EXISTS "_forms_v_rels" CASCADE;
  DROP TABLE IF EXISTS "form_submissions_rels" CASCADE;
  DROP TABLE IF EXISTS "_form_submissions_v_version_submission_data" CASCADE;
  DROP TABLE IF EXISTS "_form_submissions_v" CASCADE;
  DROP TABLE IF EXISTS "_form_submissions_v_rels" CASCADE;
  DROP TABLE IF EXISTS "vector_bulk_embeddings_runs_rels" CASCADE;
  DROP TABLE IF EXISTS "_vector_bulk_embeddings_runs_v" CASCADE;
  DROP TABLE IF EXISTS "_vector_bulk_embeddings_runs_v_rels" CASCADE;
  DROP TABLE IF EXISTS "vector_bulk_embedding_input_metadata_rels" CASCADE;
  DROP TABLE IF EXISTS "_vector_bulk_embedding_input_metadata_v" CASCADE;
  DROP TABLE IF EXISTS "_vector_bulk_embedding_input_metadata_v_rels" CASCADE;
  DROP TABLE IF EXISTS "vector_bulk_embeddings_batches_rels" CASCADE;
  DROP TABLE IF EXISTS "_vector_bulk_embeddings_batches_v" CASCADE;
  DROP TABLE IF EXISTS "_vector_bulk_embeddings_batches_v_rels" CASCADE;
  DROP TABLE IF EXISTS "odlabs_knowledge_rels" CASCADE;
  DROP TABLE IF EXISTS "_odlabs_knowledge_v" CASCADE;
  DROP TABLE IF EXISTS "_odlabs_knowledge_v_rels" CASCADE;
  DROP TABLE IF EXISTS "payload_llm_instructions" CASCADE;
  DROP TABLE IF EXISTS "payload_llm_instructions_rels" CASCADE;
  DROP TABLE IF EXISTS "contact_socials_contact_actions" CASCADE;
  DROP TABLE IF EXISTS "contact_socials_social_links" CASCADE;
  DROP TABLE IF EXISTS "contact_socials" CASCADE;
  DROP TABLE IF EXISTS "contact_socials_rels" CASCADE;
  DROP TABLE IF EXISTS "payload_jobs_stats" CASCADE;
  ALTER TABLE "pages_blocks_content_columns" DROP CONSTRAINT IF EXISTS "pages_blocks_content_columns_client_media_id_media_id_fk";
  
  ALTER TABLE "pages_blocks_form_block" DROP CONSTRAINT IF EXISTS "pages_blocks_form_block_single_form_id_forms_id_fk";
  
  ALTER TABLE "pages" DROP CONSTRAINT IF EXISTS "pages_hero_introduction_portrait_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_content_columns" DROP CONSTRAINT IF EXISTS "_pages_v_blocks_content_columns_client_media_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_form_block" DROP CONSTRAINT IF EXISTS "_pages_v_blocks_form_block_single_form_id_forms_id_fk";
  
  ALTER TABLE "_pages_v" DROP CONSTRAINT IF EXISTS "_pages_v_version_hero_introduction_portrait_id_media_id_fk";
  
  ALTER TABLE "redirects_rels" DROP CONSTRAINT IF EXISTS "redirects_rels_users_fk";
  
  ALTER TABLE "forms" DROP CONSTRAINT IF EXISTS "forms_privacy_consent_privacy_policy_id_legal_pages_id_fk";
  
  ALTER TABLE "vector_bulk_embedding_input_metadata" DROP CONSTRAINT IF EXISTS "vector_bulk_embedding_input_metadata_run_id_vector__bff5ceb3_fk";
  
  ALTER TABLE "vector_bulk_embedding_input_metadata" DROP CONSTRAINT IF EXISTS "vector_bulk_embedding_input_metadata_batch_id_vecto_62ebb73a_fk";
  
  ALTER TABLE "vector_bulk_embeddings_batches" DROP CONSTRAINT IF EXISTS "vector_bulk_embeddings_batches_run_id_vector_bulk_e_06b6616a_fk";
  
  ALTER TABLE "vector_bulk_embeddings_batches" DROP CONSTRAINT IF EXISTS "vector_bulk_embeddings_batches_retried_batch_id_vec_51b63bb1_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_legal_pages_fk";
  
  ALTER TABLE "pages_hero_links" ALTER COLUMN "link_appearance" SET DATA TYPE text;
  ALTER TABLE "pages_hero_links" ALTER COLUMN "link_appearance" SET DEFAULT 'default'::text;
  DROP TYPE IF EXISTS "public"."enum_pages_hero_links_link_appearance";
  CREATE TYPE "public"."enum_pages_hero_links_link_appearance" AS ENUM('default', 'outline');
  ALTER TABLE "pages_hero_links" ALTER COLUMN "link_appearance" SET DEFAULT 'default'::"public"."enum_pages_hero_links_link_appearance";
  ALTER TABLE "pages_hero_links" ALTER COLUMN "link_appearance" SET DATA TYPE "public"."enum_pages_hero_links_link_appearance" USING "link_appearance"::"public"."enum_pages_hero_links_link_appearance";
  ALTER TABLE "pages_blocks_cta_links" ALTER COLUMN "link_appearance" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_cta_links" ALTER COLUMN "link_appearance" SET DEFAULT 'default'::text;
  DROP TYPE IF EXISTS "public"."enum_pages_blocks_cta_links_link_appearance";
  CREATE TYPE "public"."enum_pages_blocks_cta_links_link_appearance" AS ENUM('default', 'outline');
  ALTER TABLE "pages_blocks_cta_links" ALTER COLUMN "link_appearance" SET DEFAULT 'default'::"public"."enum_pages_blocks_cta_links_link_appearance";
  ALTER TABLE "pages_blocks_cta_links" ALTER COLUMN "link_appearance" SET DATA TYPE "public"."enum_pages_blocks_cta_links_link_appearance" USING "link_appearance"::"public"."enum_pages_blocks_cta_links_link_appearance";
  ALTER TABLE "pages_blocks_content_columns" ALTER COLUMN "link_appearance" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_content_columns" ALTER COLUMN "link_appearance" SET DEFAULT 'default'::text;
  DROP TYPE IF EXISTS "public"."enum_pages_blocks_content_columns_link_appearance";
  CREATE TYPE "public"."enum_pages_blocks_content_columns_link_appearance" AS ENUM('default', 'outline');
  ALTER TABLE "pages_blocks_content_columns" ALTER COLUMN "link_appearance" SET DEFAULT 'default'::"public"."enum_pages_blocks_content_columns_link_appearance";
  ALTER TABLE "pages_blocks_content_columns" ALTER COLUMN "link_appearance" SET DATA TYPE "public"."enum_pages_blocks_content_columns_link_appearance" USING "link_appearance"::"public"."enum_pages_blocks_content_columns_link_appearance";
  ALTER TABLE "pages" ALTER COLUMN "hero_type" SET DATA TYPE text;
  ALTER TABLE "pages" ALTER COLUMN "hero_type" SET DEFAULT 'lowImpact'::text;
  DROP TYPE IF EXISTS "public"."enum_pages_hero_type";
  CREATE TYPE "public"."enum_pages_hero_type" AS ENUM('none', 'highImpact', 'mediumImpact', 'lowImpact');
  ALTER TABLE "pages" ALTER COLUMN "hero_type" SET DEFAULT 'lowImpact'::"public"."enum_pages_hero_type";
  ALTER TABLE "pages" ALTER COLUMN "hero_type" SET DATA TYPE "public"."enum_pages_hero_type" USING "hero_type"::"public"."enum_pages_hero_type";
  ALTER TABLE "_pages_v_version_hero_links" ALTER COLUMN "link_appearance" SET DATA TYPE text;
  ALTER TABLE "_pages_v_version_hero_links" ALTER COLUMN "link_appearance" SET DEFAULT 'default'::text;
  DROP TYPE IF EXISTS "public"."enum__pages_v_version_hero_links_link_appearance";
  CREATE TYPE "public"."enum__pages_v_version_hero_links_link_appearance" AS ENUM('default', 'outline');
  ALTER TABLE "_pages_v_version_hero_links" ALTER COLUMN "link_appearance" SET DEFAULT 'default'::"public"."enum__pages_v_version_hero_links_link_appearance";
  ALTER TABLE "_pages_v_version_hero_links" ALTER COLUMN "link_appearance" SET DATA TYPE "public"."enum__pages_v_version_hero_links_link_appearance" USING "link_appearance"::"public"."enum__pages_v_version_hero_links_link_appearance";
  ALTER TABLE "_pages_v_blocks_cta_links" ALTER COLUMN "link_appearance" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_cta_links" ALTER COLUMN "link_appearance" SET DEFAULT 'default'::text;
  DROP TYPE IF EXISTS "public"."enum__pages_v_blocks_cta_links_link_appearance";
  CREATE TYPE "public"."enum__pages_v_blocks_cta_links_link_appearance" AS ENUM('default', 'outline');
  ALTER TABLE "_pages_v_blocks_cta_links" ALTER COLUMN "link_appearance" SET DEFAULT 'default'::"public"."enum__pages_v_blocks_cta_links_link_appearance";
  ALTER TABLE "_pages_v_blocks_cta_links" ALTER COLUMN "link_appearance" SET DATA TYPE "public"."enum__pages_v_blocks_cta_links_link_appearance" USING "link_appearance"::"public"."enum__pages_v_blocks_cta_links_link_appearance";
  ALTER TABLE "_pages_v_blocks_content_columns" ALTER COLUMN "link_appearance" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_content_columns" ALTER COLUMN "link_appearance" SET DEFAULT 'default'::text;
  DROP TYPE IF EXISTS "public"."enum__pages_v_blocks_content_columns_link_appearance";
  CREATE TYPE "public"."enum__pages_v_blocks_content_columns_link_appearance" AS ENUM('default', 'outline');
  ALTER TABLE "_pages_v_blocks_content_columns" ALTER COLUMN "link_appearance" SET DEFAULT 'default'::"public"."enum__pages_v_blocks_content_columns_link_appearance";
  ALTER TABLE "_pages_v_blocks_content_columns" ALTER COLUMN "link_appearance" SET DATA TYPE "public"."enum__pages_v_blocks_content_columns_link_appearance" USING "link_appearance"::"public"."enum__pages_v_blocks_content_columns_link_appearance";
  ALTER TABLE "_pages_v" ALTER COLUMN "version_hero_type" SET DATA TYPE text;
  ALTER TABLE "_pages_v" ALTER COLUMN "version_hero_type" SET DEFAULT 'lowImpact'::text;
  DROP TYPE IF EXISTS "public"."enum__pages_v_version_hero_type";
  CREATE TYPE "public"."enum__pages_v_version_hero_type" AS ENUM('none', 'highImpact', 'mediumImpact', 'lowImpact');
  ALTER TABLE "_pages_v" ALTER COLUMN "version_hero_type" SET DEFAULT 'lowImpact'::"public"."enum__pages_v_version_hero_type";
  ALTER TABLE "_pages_v" ALTER COLUMN "version_hero_type" SET DATA TYPE "public"."enum__pages_v_version_hero_type" USING "version_hero_type"::"public"."enum__pages_v_version_hero_type";
  DROP INDEX IF EXISTS "pages_blocks_content_columns_client_media_idx";
  DROP INDEX IF EXISTS "pages_blocks_form_block_single_form_idx";
  DROP INDEX IF EXISTS "pages_hero_hero_introduction_portrait_idx";
  DROP INDEX IF EXISTS "_pages_v_blocks_content_columns_client_media_idx";
  DROP INDEX IF EXISTS "_pages_v_blocks_form_block_single_form_idx";
  DROP INDEX IF EXISTS "_pages_v_version_hero_version_hero_introduction_portrait_idx";
  DROP INDEX IF EXISTS "media_original_original_filename_idx";
  DROP INDEX IF EXISTS "media_variants_thumbnail_variants_thumbnail_filename_idx";
  DROP INDEX IF EXISTS "media_variants_square_variants_square_filename_idx";
  DROP INDEX IF EXISTS "media_variants_small_variants_small_filename_idx";
  DROP INDEX IF EXISTS "media_variants_medium_variants_medium_filename_idx";
  DROP INDEX IF EXISTS "media_variants_large_variants_large_filename_idx";
  DROP INDEX IF EXISTS "media_variants_xlarge_variants_xlarge_filename_idx";
  DROP INDEX IF EXISTS "media_variants_og_variants_og_filename_idx";
  DROP INDEX IF EXISTS "redirects_rels_users_id_idx";
  DROP INDEX IF EXISTS "forms_privacy_consent_privacy_consent_privacy_policy_idx";
  DROP INDEX IF EXISTS "payload_jobs_processing_until_idx";
  DROP INDEX IF EXISTS "payload_jobs_concurrency_key_idx";
  DROP INDEX IF EXISTS "payload_locked_documents_rels_legal_pages_id_idx";
  ALTER TABLE "pages_blocks_content_columns" ALTER COLUMN "enable_link" DROP DEFAULT;
  ALTER TABLE "_pages_v_blocks_content_columns" ALTER COLUMN "enable_link" DROP DEFAULT;
  ALTER TABLE "forms_blocks_checkbox" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "forms_blocks_country" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "forms_blocks_email" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "forms_blocks_number" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "forms_blocks_select_options" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "forms_blocks_select_options" ALTER COLUMN "value" SET NOT NULL;
  ALTER TABLE "forms_blocks_select" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "forms_blocks_state" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "forms_blocks_text" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "forms_blocks_textarea" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "payload_jobs_log" ALTER COLUMN "input" DROP NOT NULL;
  ALTER TABLE "pages_blocks_form_block" ADD COLUMN "form_id" integer;
  ALTER TABLE "pages" ADD COLUMN "generate_slug" boolean DEFAULT true;
  ALTER TABLE "_pages_v_blocks_form_block" ADD COLUMN "form_id" integer;
  ALTER TABLE "_pages_v" ADD COLUMN "version_generate_slug" boolean DEFAULT true;
  ALTER TABLE "posts" ADD COLUMN "generate_slug" boolean DEFAULT true;
  ALTER TABLE "_posts_v" ADD COLUMN "version_generate_slug" boolean DEFAULT true;
  ALTER TABLE "media" ADD COLUMN "folder_id" integer;
  ALTER TABLE "media" ADD COLUMN "sizes_thumbnail_url" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_thumbnail_width" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_thumbnail_height" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_thumbnail_mime_type" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_thumbnail_filesize" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_thumbnail_filename" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_square_url" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_square_width" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_square_height" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_square_mime_type" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_square_filesize" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_square_filename" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_small_url" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_small_width" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_small_height" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_small_mime_type" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_small_filesize" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_small_filename" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_medium_url" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_medium_width" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_medium_height" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_medium_mime_type" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_medium_filesize" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_medium_filename" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_large_url" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_large_width" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_large_height" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_large_mime_type" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_large_filesize" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_large_filename" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_xlarge_url" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_xlarge_width" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_xlarge_height" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_xlarge_mime_type" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_xlarge_filesize" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_xlarge_filename" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_og_url" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_og_width" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_og_height" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_og_mime_type" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_og_filesize" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_og_filename" varchar;
  ALTER TABLE "categories" ADD COLUMN "generate_slug" boolean DEFAULT true;
  ALTER TABLE "payload_jobs" ADD COLUMN "processing" boolean DEFAULT false;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "payload_folders_id" integer;
  ALTER TABLE "payload_folders_folder_type" ADD CONSTRAINT "payload_folders_folder_type_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_folders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_folders" ADD CONSTRAINT "payload_folders_folder_id_payload_folders_id_fk" FOREIGN KEY ("folder_id") REFERENCES "public"."payload_folders"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "payload_folders_folder_type_order_idx" ON "payload_folders_folder_type" USING btree ("order");
  CREATE INDEX "payload_folders_folder_type_parent_idx" ON "payload_folders_folder_type" USING btree ("parent_id");
  CREATE INDEX "payload_folders_name_idx" ON "payload_folders" USING btree ("name");
  CREATE INDEX "payload_folders_folder_idx" ON "payload_folders" USING btree ("folder_id");
  CREATE INDEX "payload_folders_updated_at_idx" ON "payload_folders" USING btree ("updated_at");
  CREATE INDEX "payload_folders_created_at_idx" ON "payload_folders" USING btree ("created_at");
  ALTER TABLE "pages_blocks_form_block" ADD CONSTRAINT "pages_blocks_form_block_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_form_block" ADD CONSTRAINT "_pages_v_blocks_form_block_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "media" ADD CONSTRAINT "media_folder_id_payload_folders_id_fk" FOREIGN KEY ("folder_id") REFERENCES "public"."payload_folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "vector_bulk_embedding_input_metadata" ADD CONSTRAINT "vector_bulk_embedding_input_metadata_run_id_vector_bulk_embeddings_runs_id_fk" FOREIGN KEY ("run_id") REFERENCES "public"."vector_bulk_embeddings_runs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "vector_bulk_embedding_input_metadata" ADD CONSTRAINT "vector_bulk_embedding_input_metadata_batch_id_vector_bulk_embeddings_batches_id_fk" FOREIGN KEY ("batch_id") REFERENCES "public"."vector_bulk_embeddings_batches"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "vector_bulk_embeddings_batches" ADD CONSTRAINT "vector_bulk_embeddings_batches_run_id_vector_bulk_embeddings_runs_id_fk" FOREIGN KEY ("run_id") REFERENCES "public"."vector_bulk_embeddings_runs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "vector_bulk_embeddings_batches" ADD CONSTRAINT "vector_bulk_embeddings_batches_retried_batch_id_vector_bulk_embeddings_batches_id_fk" FOREIGN KEY ("retried_batch_id") REFERENCES "public"."vector_bulk_embeddings_batches"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_payload_folders_fk" FOREIGN KEY ("payload_folders_id") REFERENCES "public"."payload_folders"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_form_block_form_idx" ON "pages_blocks_form_block" USING btree ("form_id");
  CREATE INDEX "_pages_v_blocks_form_block_form_idx" ON "_pages_v_blocks_form_block" USING btree ("form_id");
  CREATE INDEX "media_folder_idx" ON "media" USING btree ("folder_id");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_square_sizes_square_filename_idx" ON "media" USING btree ("sizes_square_filename");
  CREATE INDEX "media_sizes_small_sizes_small_filename_idx" ON "media" USING btree ("sizes_small_filename");
  CREATE INDEX "media_sizes_medium_sizes_medium_filename_idx" ON "media" USING btree ("sizes_medium_filename");
  CREATE INDEX "media_sizes_large_sizes_large_filename_idx" ON "media" USING btree ("sizes_large_filename");
  CREATE INDEX "media_sizes_xlarge_sizes_xlarge_filename_idx" ON "media" USING btree ("sizes_xlarge_filename");
  CREATE INDEX "media_sizes_og_sizes_og_filename_idx" ON "media" USING btree ("sizes_og_filename");
  CREATE INDEX "payload_jobs_processing_idx" ON "payload_jobs" USING btree ("processing");
  CREATE INDEX "payload_locked_documents_rels_payload_folders_id_idx" ON "payload_locked_documents_rels" USING btree ("payload_folders_id");
  ALTER TABLE "pages_blocks_content_columns" DROP COLUMN IF EXISTS "client_name";
  ALTER TABLE "pages_blocks_content_columns" DROP COLUMN IF EXISTS "client_position";
  ALTER TABLE "pages_blocks_content_columns" DROP COLUMN IF EXISTS "client_company";
  ALTER TABLE "pages_blocks_content_columns" DROP COLUMN IF EXISTS "client_media_id";
  ALTER TABLE "pages_blocks_content" DROP COLUMN IF EXISTS "layout";
  ALTER TABLE "pages_blocks_content" DROP COLUMN IF EXISTS "rich_text";
  ALTER TABLE "pages_blocks_form_block" DROP COLUMN IF EXISTS "variant";
  ALTER TABLE "pages_blocks_form_block" DROP COLUMN IF EXISTS "single_form_id";
  ALTER TABLE "pages" DROP COLUMN IF EXISTS "hero_add_padding";
  ALTER TABLE "pages" DROP COLUMN IF EXISTS "hero_padding_x";
  ALTER TABLE "pages" DROP COLUMN IF EXISTS "hero_padding_y";
  ALTER TABLE "pages" DROP COLUMN IF EXISTS "hero_introduction_header";
  ALTER TABLE "pages" DROP COLUMN IF EXISTS "hero_introduction_description";
  ALTER TABLE "pages" DROP COLUMN IF EXISTS "hero_introduction_location";
  ALTER TABLE "pages" DROP COLUMN IF EXISTS "hero_introduction_portrait_id";
  ALTER TABLE "pages" DROP COLUMN IF EXISTS "hero_introduction_a_i_c_t_a_label";
  ALTER TABLE "pages" DROP COLUMN IF EXISTS "hero_introduction_a_i_c_t_a_description";
  ALTER TABLE "pages" DROP COLUMN IF EXISTS "hero_introduction_a_i_c_t_a_link_url";
  ALTER TABLE "pages" DROP COLUMN IF EXISTS "hero_introduction_a_i_c_t_a_link_new_tab";
  ALTER TABLE "pages" DROP COLUMN IF EXISTS "meta_show_seo_image_in_mega_menu";
  ALTER TABLE "pages" DROP COLUMN IF EXISTS "meta_show_css_preview_in_mega_menu";
  ALTER TABLE "_pages_v_blocks_content_columns" DROP COLUMN IF EXISTS "client_name";
  ALTER TABLE "_pages_v_blocks_content_columns" DROP COLUMN IF EXISTS "client_position";
  ALTER TABLE "_pages_v_blocks_content_columns" DROP COLUMN IF EXISTS "client_company";
  ALTER TABLE "_pages_v_blocks_content_columns" DROP COLUMN IF EXISTS "client_media_id";
  ALTER TABLE "_pages_v_blocks_content" DROP COLUMN IF EXISTS "layout";
  ALTER TABLE "_pages_v_blocks_content" DROP COLUMN IF EXISTS "rich_text";
  ALTER TABLE "_pages_v_blocks_form_block" DROP COLUMN IF EXISTS "variant";
  ALTER TABLE "_pages_v_blocks_form_block" DROP COLUMN IF EXISTS "single_form_id";
  ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_hero_add_padding";
  ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_hero_padding_x";
  ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_hero_padding_y";
  ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_hero_introduction_header";
  ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_hero_introduction_description";
  ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_hero_introduction_location";
  ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_hero_introduction_portrait_id";
  ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_hero_introduction_a_i_c_t_a_label";
  ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_hero_introduction_a_i_c_t_a_description";
  ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_hero_introduction_a_i_c_t_a_link_url";
  ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_hero_introduction_a_i_c_t_a_link_new_tab";
  ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_meta_show_seo_image_in_mega_menu";
  ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_meta_show_css_preview_in_mega_menu";
  ALTER TABLE "posts" DROP COLUMN IF EXISTS "meta_show_seo_image_in_mega_menu";
  ALTER TABLE "posts" DROP COLUMN IF EXISTS "meta_show_css_preview_in_mega_menu";
  ALTER TABLE "posts" DROP COLUMN IF EXISTS "meta_exclude_from_index";
  ALTER TABLE "_posts_v" DROP COLUMN IF EXISTS "version_meta_show_seo_image_in_mega_menu";
  ALTER TABLE "_posts_v" DROP COLUMN IF EXISTS "version_meta_show_css_preview_in_mega_menu";
  ALTER TABLE "_posts_v" DROP COLUMN IF EXISTS "version_meta_exclude_from_index";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "prefix";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "_objectkey";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "_stored";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "_transforms";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "original_filename";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "original_url";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "original_mime_type";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "original_filesize";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "original_width";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "original_height";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "original_prefix";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "original__objectkey";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "original__stored";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_thumbnail_url";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_thumbnail_width";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_thumbnail_height";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_thumbnail_mime_type";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_thumbnail_filesize";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_thumbnail_filename";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_thumbnail_prefix";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_thumbnail__objectkey";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_thumbnail__stored";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_square_url";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_square_width";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_square_height";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_square_mime_type";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_square_filesize";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_square_filename";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_square_prefix";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_square__objectkey";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_square__stored";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_small_url";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_small_width";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_small_height";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_small_mime_type";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_small_filesize";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_small_filename";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_small_prefix";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_small__objectkey";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_small__stored";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_medium_url";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_medium_width";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_medium_height";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_medium_mime_type";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_medium_filesize";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_medium_filename";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_medium_prefix";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_medium__objectkey";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_medium__stored";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_large_url";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_large_width";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_large_height";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_large_mime_type";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_large_filesize";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_large_filename";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_large_prefix";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_large__objectkey";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_large__stored";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_xlarge_url";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_xlarge_width";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_xlarge_height";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_xlarge_mime_type";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_xlarge_filesize";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_xlarge_filename";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_xlarge_prefix";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_xlarge__objectkey";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_xlarge__stored";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_og_url";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_og_width";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_og_height";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_og_mime_type";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_og_filesize";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_og_filename";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_og_prefix";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_og__objectkey";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "variants_og__stored";
  ALTER TABLE "users_sessions" DROP COLUMN IF EXISTS "refresh_count";
  ALTER TABLE "users_sessions" DROP COLUMN IF EXISTS "refreshed_at";
  ALTER TABLE "users_sessions" DROP COLUMN IF EXISTS "label";
  ALTER TABLE "users_sessions" DROP COLUMN IF EXISTS "type";
  ALTER TABLE "users_sessions" DROP COLUMN IF EXISTS "metadata";
  ALTER TABLE "users" DROP COLUMN IF EXISTS "reset_password_requested_at";
  ALTER TABLE "redirects_rels" DROP COLUMN IF EXISTS "users_id";
  ALTER TABLE "forms_blocks_checkbox" DROP COLUMN IF EXISTS "placeholder";
  ALTER TABLE "forms_blocks_country" DROP COLUMN IF EXISTS "placeholder";
  ALTER TABLE "forms_blocks_email" DROP COLUMN IF EXISTS "placeholder";
  ALTER TABLE "forms_blocks_number" DROP COLUMN IF EXISTS "placeholder";
  ALTER TABLE "forms_blocks_state" DROP COLUMN IF EXISTS "placeholder";
  ALTER TABLE "forms_blocks_text" DROP COLUMN IF EXISTS "placeholder";
  ALTER TABLE "forms_blocks_textarea" DROP COLUMN IF EXISTS "placeholder";
  ALTER TABLE "forms" DROP COLUMN IF EXISTS "preview_step_title";
  ALTER TABLE "forms" DROP COLUMN IF EXISTS "preview_step_description";
  ALTER TABLE "forms" DROP COLUMN IF EXISTS "form_layout";
  ALTER TABLE "forms" DROP COLUMN IF EXISTS "privacy_consent_enabled";
  ALTER TABLE "forms" DROP COLUMN IF EXISTS "privacy_consent_privacy_policy_id";
  ALTER TABLE "payload_jobs_log" DROP COLUMN IF EXISTS "parent_task_slug";
  ALTER TABLE "payload_jobs_log" DROP COLUMN IF EXISTS "parent_task_i_d";
  ALTER TABLE "payload_jobs" DROP COLUMN IF EXISTS "meta";
  ALTER TABLE "payload_jobs" DROP COLUMN IF EXISTS "processing_until";
  ALTER TABLE "payload_jobs" DROP COLUMN IF EXISTS "processing_token";
  ALTER TABLE "payload_jobs" DROP COLUMN IF EXISTS "concurrency_key";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "legal_pages_id";
  DROP TYPE IF EXISTS "public"."enum_pages_blocks_content_link_group_link_type";
  DROP TYPE IF EXISTS "public"."enum_pages_blocks_content_link_group_link_appearance";
  DROP TYPE IF EXISTS "public"."enum_pages_blocks_content_layout";
  DROP TYPE IF EXISTS "public"."enum_pages_blocks_form_block_variant";
  DROP TYPE IF EXISTS "public"."enum_pages_blocks_ai_block_default_scope";
  DROP TYPE IF EXISTS "public"."enum__pages_v_blocks_content_link_group_link_type";
  DROP TYPE IF EXISTS "public"."enum__pages_v_blocks_content_link_group_link_appearance";
  DROP TYPE IF EXISTS "public"."enum__pages_v_blocks_content_layout";
  DROP TYPE IF EXISTS "public"."enum__pages_v_blocks_form_block_variant";
  DROP TYPE IF EXISTS "public"."enum__pages_v_blocks_ai_block_default_scope";
  DROP TYPE IF EXISTS "public"."enum_legal_pages_document_type";
  DROP TYPE IF EXISTS "public"."enum_legal_pages_content_mode";
  DROP TYPE IF EXISTS "public"."enum_legal_pages_embed_preset";
  DROP TYPE IF EXISTS "public"."enum_legal_pages_embed_cookiebot_blocking_mode";
  DROP TYPE IF EXISTS "public"."enum_legal_pages_status";
  DROP TYPE IF EXISTS "public"."enum__legal_pages_v_version_document_type";
  DROP TYPE IF EXISTS "public"."enum__legal_pages_v_version_content_mode";
  DROP TYPE IF EXISTS "public"."enum__legal_pages_v_version_embed_preset";
  DROP TYPE IF EXISTS "public"."enum__legal_pages_v_version_embed_cookiebot_blocking_mode";
  DROP TYPE IF EXISTS "public"."enum__legal_pages_v_version_status";
  DROP TYPE IF EXISTS "public"."enum__redirects_v_version_to_type";
  DROP TYPE IF EXISTS "public"."enum_forms_form_layout";
  DROP TYPE IF EXISTS "public"."enum__forms_v_version_confirmation_type";
  DROP TYPE IF EXISTS "public"."enum__forms_v_version_form_layout";
  DROP TYPE IF EXISTS "public"."enum__vector_bulk_embeddings_runs_v_version_status";
  DROP TYPE IF EXISTS "public"."enum__vector_bulk_embeddings_batches_v_version_status";
  DROP TYPE IF EXISTS "public"."enum_payload_jobs_log_parent_task_slug";
  DROP TYPE IF EXISTS "public"."enum_payload_llm_instructions_entity_type";
  DROP TYPE IF EXISTS "public"."enum_contact_socials_contact_actions_link_type";
  DROP TYPE IF EXISTS "public"."enum_contact_socials_social_links_profile";
  DROP TYPE IF EXISTS "public"."enum_contact_socials_social_links_platform";`)
}
