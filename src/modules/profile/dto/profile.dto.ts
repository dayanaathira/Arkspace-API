import { Expose, Type } from 'class-transformer';
import { StatusDto } from './status.dto';
import { StackDto } from './stack.dto';

export class DefaultProfileDto {
  @Expose()
  id!: number;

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
}

export class ProfileDto extends DefaultProfileDto {
  @Expose()
  @Type(() => StackDto)
  profileStacks?: StackDto[];

  @Expose()
  role?: string;

  @Expose()
  yearsOfExperience?: string;

  @Expose()
  @Type(() => StatusDto)
  status?: StatusDto;
}
