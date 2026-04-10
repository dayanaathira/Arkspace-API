import { Entity, Property } from '@mikro-orm/decorators/legacy';
import { Base } from './base.entity';

@Entity()
export class Stack extends Base {
  @Property({ type: 'text', nullable: true })
  category?: string;

  @Property({ type: 'text', nullable: true })
  profiency?: string;
}
