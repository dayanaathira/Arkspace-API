import {
  BeforeUpdate,
  Entity,
  PrimaryKey,
  Property,
} from '@mikro-orm/decorators/legacy';
import { nowKL } from '../../../common/util/date.util';

@Entity()
export class Experience {
  @PrimaryKey()
  id!: number;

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
}
