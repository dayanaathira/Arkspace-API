import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsNumber, IsString } from 'class-validator';

export class AddHobbyDto {
  @ApiProperty()
  @IsNumber()
  @Type(() => Number)
  categoryId!: number;

  @ApiProperty()
  @IsString()
  @Type(() => String)
  description!: string;

  @ApiProperty()
  @IsString()
  @Type(() => String)
  userId!: string;
}
