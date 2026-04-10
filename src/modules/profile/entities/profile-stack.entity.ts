import {
  BeforeUpdate,
  Entity,
  ManyToOne,
  PrimaryKey,
  Property,
} from '@mikro-orm/decorators/legacy';
import { nowKL } from '../../../common/util/date.util';
import { Stack } from './stack.entity';
import { Cascade } from '@mikro-orm/core';
import { Profile } from './profile.entity';

@Entity()
export class ProfileStack {
  @PrimaryKey()
  id!: number;

  @ManyToOne(() => Stack, {
    fieldName: 'stack_id',
    nullable: true,
    cascade: [Cascade.PERSIST],
  })
  stack!: Stack;

  @ManyToOne(() => Profile, {
    fieldName: 'profile_id',
    nullable: true,
    cascade: [Cascade.PERSIST],
  })
  profile!: Profile;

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
