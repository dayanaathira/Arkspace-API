import { Expose, Type } from 'class-transformer';
import { StackDto } from './stack.dto';

export class ProfileStackDto {
  @Expose()
  id!: number;

  @Expose()
  @Type(() => StackDto)
  stack!: StackDto;
}
