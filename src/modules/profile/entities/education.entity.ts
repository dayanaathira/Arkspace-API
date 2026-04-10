import {
  BeforeUpdate,
  Entity,
  PrimaryKey,
  Property,
} from '@mikro-orm/decorators/legacy';
import { nowKL } from '../../../common/util/date.util';

@Entity()
export class Education {
  @PrimaryKey()
  id!: number;

  @Property({ type: 'text' })
  name!: string;

  @Property({ type: 'text' })
  degree!: string;

  @Property({ type: 'text', nullable: true })
  fieldOfStudy?: string;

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
