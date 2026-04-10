import { Expose, Type } from 'class-transformer';
import { StatusDto } from './status.dto';
import { StackDto } from './stack.dto';

export class ProfileDto {
  @Expose()
  userId!: string;

  @Expose()
  name!: string;

  @Expose()
  email!: string;

  @Expose()
  github?: string;

  @Expose()
  linkedin?: string;

  @Expose()
  phoneNo?: string;

  @Expose()
  location?: string;

  @Expose()
  @Type(() => StackDto)
  stack?: StackDto[];

  @Expose()
  role?: string;

  @Expose()
  yearsOfExperience?: string;

  @Expose()
  @Type(() => StatusDto)
  status?: StatusDto;
}
