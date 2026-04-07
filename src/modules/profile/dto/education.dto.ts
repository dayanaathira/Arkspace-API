import { Expose } from "class-transformer";

export class EducationDto {
    @Expose()
    id!: number;

    @Expose()
    name!: string;

    @Expose()
    degree!: string;

    @Expose()
    fieldOfStudy!: string;

    @Expose()
    startDate!: number;

    @Expose()
    endDate!: number;
}