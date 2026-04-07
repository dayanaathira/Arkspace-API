import { Expose } from 'class-transformer';

export class StackDto {
  @Expose()
  id!: number;

  @Expose()
  name!: string;

  @Expose()
  category?: string | null;

  @Expose()
  profiency?: string | null;
}
