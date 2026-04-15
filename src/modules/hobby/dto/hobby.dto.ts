import { Expose, Type } from 'class-transformer';
import { StatusDto } from '../../profile/dto/status.dto';

export class HobbyDto {
  @Expose()
  id!: number;

  @Expose()
  @Type(() => StatusDto)
  category!: StatusDto;

  @Expose()
  description!: string;
}
