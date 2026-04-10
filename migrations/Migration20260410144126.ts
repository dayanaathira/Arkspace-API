import { Migration } from '@mikro-orm/migrations';

export class Migration20260410144126 extends Migration {

  override up(): void | Promise<void> {
    this.addSql(`create table "ark_db"."details" (   "id" serial primary key,   "name" text not null,   "description" text not null,   "experience" int not null,   "updated_at" timestamp null default CURRENT_TIMESTAMP,   "updated_by" varchar(255) null,   "created_at" timestamp not null default current_timestamp,   "created_by" varchar(255) null );`);
    this.addSql(`create table "ark_db"."education" (   "id" serial primary key,   "name" text not null,   "degree" text not null,   "field_of_study" text null,   "start_date" int not null,   "end_date" int null,   "updated_at" timestamp null default CURRENT_TIMESTAMP,   "updated_by" varchar(255) null,   "created_at" timestamp not null default current_timestamp,   "created_by" varchar(255) null );`);
    this.addSql(`create table "ark_db"."experience" (   "id" serial primary key,   "company" text not null,   "role" text not null,   "location" text null,   "duration" text not null,   "type" text not null,   "updated_at" timestamp null default CURRENT_TIMESTAMP,   "updated_by" varchar(255) null,   "created_at" timestamp not null default current_timestamp,   "created_by" varchar(255) null );`);
    this.addSql(`create table "ark_db"."profile" (   "id" serial primary key,   "user_id" varchar(255) not null,   "name" text not null,   "email" varchar(255) not null,   "github" text null,   "linkedin" text null,   "phone_no" varchar(255) null,   "location" text null,   "role" text null,   "years_of_experience" text null,   "updated_at" timestamp null default CURRENT_TIMESTAMP,   "updated_by" varchar(255) null,   "created_at" timestamp not null default current_timestamp,   "created_by" varchar(255) null );`);
    this.addSql(`create table "ark_db"."projects" (   "id" serial primary key,   "user_id" varchar(255) not null,   "name" text not null,   "description" text null,   "impact" text null,   "status" int null,   "updated_at" timestamp null default CURRENT_TIMESTAMP,   "updated_by" varchar(255) null,   "created_at" timestamp not null default current_timestamp,   "created_by" varchar(255) null );`);
    this.addSql(`create table "ark_db"."stack" (   "id" serial primary key,   "name" varchar(255) not null,   "description" text null,   "updated_at" timestamp null default CURRENT_TIMESTAMP,   "updated_by" varchar(255) null,   "created_at" timestamp not null default current_timestamp,   "created_by" varchar(255) null,   "category" text null,   "profiency" text null );`);
    this.addSql(`create table "ark_db"."status" (   "id" serial primary key,   "name" varchar(255) not null,   "description" text null,   "updated_at" timestamp null default CURRENT_TIMESTAMP,   "updated_by" varchar(255) null,   "created_at" timestamp not null default current_timestamp,   "created_by" varchar(255) null );`);
  }

  override down(): void | Promise<void> {
    this.addSql(`drop table if exists "ark_db"."details" cascade;`);
    this.addSql(`drop table if exists "ark_db"."education" cascade;`);
    this.addSql(`drop table if exists "ark_db"."experience" cascade;`);
    this.addSql(`drop table if exists "ark_db"."profile" cascade;`);
    this.addSql(`drop table if exists "ark_db"."projects" cascade;`);
    this.addSql(`drop table if exists "ark_db"."stack" cascade;`);
    this.addSql(`drop table if exists "ark_db"."status" cascade;`);
  }

}
