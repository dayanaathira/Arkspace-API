import {
  BeforeUpdate,
  Entity,
  ManyToOne,
  PrimaryKey,
  Property,
} from '@mikro-orm/decorators/legacy';
import { nowKL } from '../../../common/util/date.util';
import { Cascade } from '@mikro-orm/core';
import { Profile } from './profile.entity';

@Entity()
export class Education {
  @PrimaryKey()
  id!: number;

  @ManyToOne(() => Profile, {
    fieldName: 'profile_id',
    nullable: true,
    cascade: [Cascade.PERSIST],
  })
  profile!: Profile;

  @Property({ type: 'text' })
  name!: string;

  @Property({ type: 'text' })
  degree!: string;

  @Property({ type: 'text', nullable: true })
  fieldOfStudy?: string;

  @Property({ type: 'float', nullable: true })
  cgpa?: number;

  @Property()
  startDate!: number;

  @Property({ nullable: true })
  endDate?: number;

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
