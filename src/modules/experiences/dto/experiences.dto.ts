import { Expose, Type } from 'class-transformer';
import { DetailsDto } from './details.dto';
import { StackDto } from '../../../modules/profile/dto/stack.dto';

export class DefaultExperiencesDto {
  @Expose()
  id!: number;

  @Expose()
  company!: string;

  @Expose()
  role!: string;

  @Expose()
  location!: string;

  @Expose()
  duration!: string;

  @Expose()
  type!: string;
}

export class ExperiencesDto extends DefaultExperiencesDto {
  @Expose()
  @Type(() => DetailsDto)
  details!: DetailsDto[];

  @Expose()
  @Type(() => StackDto)
  stack?: StackDto[];
}
