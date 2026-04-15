import { Migration } from '@mikro-orm/migrations';

export class Migration20260415064836 extends Migration {

  override up(): void | Promise<void> {
    this.addSql(`create table "ark_db"."hobby_category" (   "id" serial primary key,   "name" varchar(255) not null,   "description" text null,   "updated_at" timestamp null default CURRENT_TIMESTAMP,   "updated_by" varchar(255) null,   "created_at" timestamp not null default current_timestamp,   "created_by" varchar(255) null );`);
    this.addSql(`alter table "ark_db"."hobby" drop constraint "hobby_profile_id_foreign";`);
    this.addSql(`alter table "ark_db"."hobby" drop column "category";`);
    this.addSql(`alter table "ark_db"."hobby" add "category_id" int not null;`);
    this.addSql(`alter table "ark_db"."hobby" add constraint "hobby_category_id_foreign" foreign key ("category_id") references "ark_db"."hobby_category" ("id");`);
    this.addSql(`alter table "ark_db"."hobby" alter column "profile_id" set not null;`);
    this.addSql(`alter table "ark_db"."hobby" add constraint "hobby_profile_id_foreign" foreign key ("profile_id") references "ark_db"."profile" ("id");`);
  }

  override down(): void | Promise<void> {
    this.addSql(`alter table "ark_db"."hobby" drop constraint "hobby_category_id_foreign";`);
    this.addSql(`drop table if exists "ark_db"."hobby_category" cascade;`);
    this.addSql(`alter table "ark_db"."hobby" drop constraint "hobby_profile_id_foreign";`);
    this.addSql(`alter table "ark_db"."hobby" drop column "category_id";`);
    this.addSql(`alter table "ark_db"."hobby" add "category" text not null;`);
    this.addSql(`alter table "ark_db"."hobby" alter column "profile_id" drop not null;`);
    this.addSql(`alter table "ark_db"."hobby" add constraint "hobby_profile_id_foreign" foreign key ("profile_id") references "ark_db"."profile" ("id") on update no action on delete set null;`);
  }

}
