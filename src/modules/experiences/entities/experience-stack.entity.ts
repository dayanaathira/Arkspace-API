import {
  BeforeUpdate,
  Entity,
  ManyToOne,
  PrimaryKey,
  Property,
} from '@mikro-orm/decorators/legacy';
import { nowKL } from '../../../common/util/date.util';
import { Cascade } from '@mikro-orm/core';
import { Stack } from '../../profile/entities/stack.entity';
import { Experience } from './experience.entity';

@Entity()
export class ExperienceStack {
  @PrimaryKey()
  id!: number;

  @ManyToOne(() => Stack, {
    fieldName: 'stack_id',
    nullable: true,
    cascade: [Cascade.PERSIST],
  })
  stack!: Stack;

  @ManyToOne(() => Experience, {
    fieldName: 'experience_id',
    nullable: true,
    cascade: [Cascade.PERSIST],
  })
  experience!: Experience;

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
