import { Migration } from '@mikro-orm/migrations';

export class Migration20260410154832 extends Migration {

  override up(): void | Promise<void> {
    this.addSql(`alter table "ark_db"."experience" add "profile_id" int null;`);
    this.addSql(`alter table "ark_db"."experience" add constraint "experience_profile_id_foreign" foreign key ("profile_id") references "ark_db"."profile" ("id") on delete set null;`);
    this.addSql(`alter table "ark_db"."details" drop column "experience";`);
    this.addSql(`alter table "ark_db"."details" add "experience_id" int null;`);
    this.addSql(`alter table "ark_db"."details" add constraint "details_experience_id_foreign" foreign key ("experience_id") references "ark_db"."experience" ("id") on delete set null;`);
  }

  override down(): void | Promise<void> {
    this.addSql(`alter table "ark_db"."details" drop constraint "details_experience_id_foreign";`);
    this.addSql(`alter table "ark_db"."experience" drop constraint "experience_profile_id_foreign";`);
    this.addSql(`alter table "ark_db"."details" drop column "experience_id";`);
    this.addSql(`alter table "ark_db"."details" add "experience" int4 not null;`);
    this.addSql(`alter table "ark_db"."experience" drop column "profile_id";`);
  }

}
