import {
  BeforeUpdate,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryKey,
  Property,
} from '@mikro-orm/decorators/legacy';
import { nowKL } from '../../../common/util/date.util';
import { Status } from './status.entity';
import { Cascade, Collection } from '@mikro-orm/core';
import { ProfileStack } from './profile-stack.entity';

@Entity()
export class Profile {
  @PrimaryKey()
  id!: number;

  @Property()
  userId!: string;

  @Property({ type: 'text' })
  name!: string;

  @Property()
  email!: string;

  @Property({ type: 'text', nullable: true })
  github?: string;

  @Property({ type: 'text', nullable: true })
  linkedin?: string;

  @Property({ type: 'string', nullable: true })
  phoneNo?: string;

  @Property({ type: 'text', nullable: true })
  location?: string;

  @Property({ type: 'text', nullable: true })
  role?: string;

  @Property({ type: 'text', nullable: true })
  yearsOfExperience?: string;

  @ManyToOne(() => Status, {
    fieldName: 'status_id',
    nullable: true,
    cascade: [Cascade.PERSIST],
  })
  status?: Status;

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

  @OneToMany(() => ProfileStack, (profileStack) => profileStack.profile)
  profileStacks = new Collection<ProfileStack>(this);
}
