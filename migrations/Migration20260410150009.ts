import { Migration } from '@mikro-orm/migrations';

export class Migration20260410150009 extends Migration {

  override up(): void | Promise<void> {
    this.addSql(`alter table "ark_db"."projects" drop column "status";`);
    this.addSql(`alter table "ark_db"."projects" add "status_id" int null;`);
    this.addSql(`alter table "ark_db"."projects" add constraint "projects_status_id_foreign" foreign key ("status_id") references "ark_db"."status" ("id") on delete set null;`);
    this.addSql(`alter table "ark_db"."profile" add "status_id" int null;`);
    this.addSql(`alter table "ark_db"."profile" add constraint "profile_status_id_foreign" foreign key ("status_id") references "ark_db"."status" ("id") on delete set null;`);
  }

  override down(): void | Promise<void> {
    this.addSql(`alter table "ark_db"."profile" drop constraint "profile_status_id_foreign";`);
    this.addSql(`alter table "ark_db"."projects" drop constraint "projects_status_id_foreign";`);
    this.addSql(`alter table "ark_db"."profile" drop column "status_id";`);
    this.addSql(`alter table "ark_db"."projects" drop column "status_id";`);
    this.addSql(`alter table "ark_db"."projects" add "status" int4 null;`);
  }

}
