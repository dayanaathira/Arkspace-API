import { Exclude, Expose } from "class-transformer";

export class DetailsDto {
    @Expose()
    id!: number;

    @Expose()
    name!: string;

    @Exclude()
    experienceId!: number;

    @Expose()
    description!: string
}