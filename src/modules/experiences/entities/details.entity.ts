import {
  BeforeUpdate,
  Entity,
  ManyToOne,
  PrimaryKey,
  Property,
} from '@mikro-orm/decorators/legacy';
import { nowKL } from '../../../common/util/date.util';
import { Experience } from './experience.entity';
import { Cascade } from '@mikro-orm/core';

@Entity()
export class Details {
  @PrimaryKey()
  id!: number;

  @Property({ type: 'text' })
  name!: string;

  @Property({ type: 'text' })
  description!: string;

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
