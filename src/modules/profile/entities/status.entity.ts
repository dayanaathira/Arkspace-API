import { Entity } from '@mikro-orm/decorators/legacy';
import { Base } from './base.entity';

@Entity()
export class Status extends Base {}
