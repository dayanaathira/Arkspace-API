import { Migration } from '@mikro-orm/migrations';

export class Migration20260410152631 extends Migration {

  override up(): void | Promise<void> {
    this.addSql(`create table "ark_db"."project_stack" (   "id" serial primary key,   "stack_id" int null,   "project_id" int null,   "updated_at" timestamp null default CURRENT_TIMESTAMP,   "updated_by" varchar(255) null,   "created_at" timestamp not null default current_timestamp,   "created_by" varchar(255) null );`);
    this.addSql(`alter table "ark_db"."project_stack" add constraint "project_stack_stack_id_foreign" foreign key ("stack_id") references "ark_db"."stack" ("id") on delete set null;`);
    this.addSql(`alter table "ark_db"."project_stack" add constraint "project_stack_project_id_foreign" foreign key ("project_id") references "ark_db"."projects" ("id") on delete set null;`);
    this.addSql(`alter table "ark_db"."projects" drop column "user_id";`);
    this.addSql(`alter table "ark_db"."projects" add "profile_id" int null;`);
    this.addSql(`alter table "ark_db"."projects" add constraint "projects_profile_id_foreign" foreign key ("profile_id") references "ark_db"."profile" ("id") on delete set null;`);
  }

  override down(): void | Promise<void> {
    this.addSql(`drop table if exists "ark_db"."project_stack" cascade;`);
    this.addSql(`alter table "ark_db"."projects" drop constraint "projects_profile_id_foreign";`);
    this.addSql(`alter table "ark_db"."projects" drop column "profile_id";`);
    this.addSql(`alter table "ark_db"."projects" add "user_id" varchar(255) not null;`);
  }

}
