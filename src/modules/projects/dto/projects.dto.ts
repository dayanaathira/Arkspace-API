import { Expose, Type } from "class-transformer";
import { StatusDto } from "../../../modules/profile/dto/status.dto";
import { StackDto } from "../../../modules/profile/dto/stack.dto";

export class ProjectsDto {
    @Expose()
    id!: number;

    @Expose()
    userId!: string;

    @Expose()
    name!: string;

    @Expose()
    @Type(() => StackDto)
    projectStacks?: StackDto[];

    @Expose()
    description?: string;

    @Expose()
    impact?: string;

    @Expose()
    @Type(() => StatusDto)
    status?: StatusDto
}