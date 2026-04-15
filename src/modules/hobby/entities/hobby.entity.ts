import {
  BeforeUpdate,
  Entity,
  ManyToOne,
  PrimaryKey,
  Property,
} from '@mikro-orm/decorators/legacy';
import { Profile } from '../../profile/entities/profile.entity';
import { nowKL } from '../../../common/util/date.util';
import { Cascade } from '@mikro-orm/core';
import { HobbyCategory } from './hobby-category.entity';

@Entity()
export class Hobby {
  @PrimaryKey()
  id!: number;

  @ManyToOne(() => Profile, {
    fieldName: 'profile_id',
    cascade: [Cascade.PERSIST],
  })
  profile!: Profile;

  @Property({ type: 'text' })
  description!: string;

  @ManyToOne(() => HobbyCategory, {
    fieldName: 'category_id',
    cascade: [Cascade.PERSIST],
  })
  category!: HobbyCategory;

  @Property({
    columnType: 'timestamp',
    nullable: true,
    defaultRaw: 'CURRENT_TIMESTAMP',
  })
  updatedAt?: Date;

  @BeforeUpdate()
  updateTimestamp() {
    this.updatedAt = nowKL();
  }

  @Property({ nullable: true })
  updatedBy?: string;

  @Property({
    columnType: 'timestamp',
    nullable: false,
    defaultRaw: 'current_timestamp',
  })
  createdAt!: Date;

  @Property({ nullable: true })
  createdBy?: string;
}
