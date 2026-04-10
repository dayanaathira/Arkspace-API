import {
  BeforeUpdate,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryKey,
  Property,
} from '@mikro-orm/decorators/legacy';
import { nowKL } from '../../../common/util/date.util';
import { Profile } from '../../profile/entities/profile.entity';
import { Cascade, Collection } from '@mikro-orm/core';
import { Details } from './details.entity';
import { ExperienceStack } from './experience-stack.entity';

@Entity()
export class Experience {
  @PrimaryKey()
  id!: number;

  @ManyToOne(() => Profile, {
    fieldName: 'profile_id',
    nullable: true,
    cascade: [Cascade.PERSIST],
  })
  profile!: Profile;

  @Property({ type: 'text' })
  company!: string;

  @Property({ type: 'text' })
  role!: string;

  @Property({ type: 'text', nullable: true })
  location?: string;

  @Property({ type: 'text' })
  duration!: string;

  @Property({ type: 'text' })
  type!: string;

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

  @OneToMany(() => Details, (details) => details.experience)
  details = new Collection<Details>(this);

  @OneToMany(
    () => ExperienceStack,
    (experienceStack) => experienceStack.experience,
  )
  experienceStack = new Collection<ExperienceStack>(this);
}
