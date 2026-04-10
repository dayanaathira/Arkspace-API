import {
  BeforeUpdate,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryKey,
  Property,
} from '@mikro-orm/decorators/legacy';
import { nowKL } from '../../../common/util/date.util';
import { Status } from '../../profile/entities/status.entity';
import { Cascade, Collection } from '@mikro-orm/core';
import { Profile } from '../../profile/entities/profile.entity';
import { ProjectStack } from './project-stack.entity';

@Entity()
export class Projects {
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

  @Property({ type: 'text', nullable: true })
  description?: string;

  @Property({ type: 'text' })
  impact?: string;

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

  @OneToMany(() => ProjectStack, (stack) => stack.project)
  projectStacks = new Collection<ProjectStack>(this);
}
