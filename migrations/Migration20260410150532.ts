import { Migration } from '@mikro-orm/migrations';

export class Migration20260410150532 extends Migration {

  override up(): void | Promise<void> {
    this.addSql(`create table "ark_db"."profile_stack" (   "id" serial primary key,   "stack_id" int null,   "profile_id" int null,   "updated_at" timestamp null default CURRENT_TIMESTAMP,   "updated_by" varchar(255) null,   "created_at" timestamp not null default current_timestamp,   "created_by" varchar(255) null );`);
    this.addSql(`alter table "ark_db"."profile_stack" add constraint "profile_stack_stack_id_foreign" foreign key ("stack_id") references "ark_db"."stack" ("id") on delete set null;`);
    this.addSql(`alter table "ark_db"."profile_stack" add constraint "profile_stack_profile_id_foreign" foreign key ("profile_id") references "ark_db"."profile" ("id") on delete set null;`);
  }

  override down(): void | Promise<void> {
    this.addSql(`drop table if exists "ark_db"."profile_stack" cascade;`);
  }

}
