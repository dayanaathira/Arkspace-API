import { Migration } from '@mikro-orm/migrations';

export class Migration20260410152033 extends Migration {

  override up(): void | Promise<void> {
    this.addSql(`alter table "ark_db"."education" add "profile_id" int null;`);
    this.addSql(`alter table "ark_db"."education" add constraint "education_profile_id_foreign" foreign key ("profile_id") references "ark_db"."profile" ("id") on delete set null;`);
  }

  override down(): void | Promise<void> {
    this.addSql(`alter table "ark_db"."education" drop constraint "education_profile_id_foreign";`);
    this.addSql(`alter table "ark_db"."education" drop column "profile_id";`);
  }

}
