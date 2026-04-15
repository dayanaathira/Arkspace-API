import { Migration } from '@mikro-orm/migrations';

export class Migration20260415034338 extends Migration {

  override up(): void | Promise<void> {
    this.addSql(`create table "ark_db"."hobby" (   "id" serial primary key,   "profile_id" int null,   "description" text not null,   "category" text not null,   "updated_at" timestamp null default CURRENT_TIMESTAMP,   "updated_by" varchar(255) null,   "created_at" timestamp not null default current_timestamp,   "created_by" varchar(255) null );`);
    this.addSql(`alter table "ark_db"."hobby" add constraint "hobby_profile_id_foreign" foreign key ("profile_id") references "ark_db"."profile" ("id") on delete set null;`);
  }

  override down(): void | Promise<void> {
    this.addSql(`drop table if exists "ark_db"."hobby" cascade;`);
  }

}
