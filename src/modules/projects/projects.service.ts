import { HttpStatus, Injectable } from '@nestjs/common';
import { ErrorHandlerService } from '../../common/services/error-handler.service';
import { ProjectsDto } from './dto/projects.dto';
import { plainToInstance } from 'class-transformer';
import { StackDto } from '../profile/dto/stack.dto';
import { EntityManager, QueryOrder, wrap } from '@mikro-orm/postgresql';
import { Projects } from './entities/projects.entity';
import { profile } from 'console';
import { Profile } from '../profile/entities/profile.entity';
import { Stack } from '../profile/entities/stack.entity';

@Injectable()
export class ProjectsService {
  constructor(
    private readonly em: EntityManager,
    private readonly errorHandler: ErrorHandlerService,
  ) {}

  async getProjects(userId: string): Promise<ProjectsDto[]> {
    try {
      if (!userId) {
        throw this.errorHandler.throwCustomError(
          'Missing userId',
          HttpStatus.BAD_REQUEST,
        );
      }

      const profile = await this.em.findOne(Profile, { userId });

      if (!profile)
        throw this.errorHandler.throwCustomError(
          'Profile not found',
          HttpStatus.NOT_FOUND,
        );

      const projects = await this.em.find(
        Projects,
        { profile: profile.id },
        {
          orderBy: { id: QueryOrder.asc },
          populate: ['status', 'projectStacks.stack'],
        },
      );

      const mapped = projects.map((p) => {
        const obj = wrap(p).toObject();
        return {
          ...obj,
          projectStacks: Array.isArray(obj.projectStacks)
            ? obj.projectStacks.map((ps: any) => ps.stack)
            : [],
        };
      });

      return plainToInstance(ProjectsDto, mapped, {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      throw this.errorHandler.handleServiceError(
        error,
        ProjectsService,
        ' getProjects',
      );
    }
  }

  async stacks(userId: string): Promise<StackDto[]> {
    try {
      if (!userId) {
        throw this.errorHandler.throwCustomError(
          'Missing userId',
          HttpStatus.BAD_REQUEST,
        );
      }

      const profile = await this.em.findOne(Profile, { userId });

      if (!profile)
        throw this.errorHandler.throwCustomError(
          'Profile not found',
          HttpStatus.NOT_FOUND,
        );

      const stacks = await this.em.find(
        Stack,
        {},
        { orderBy: { id: QueryOrder.ASC } },
      );

      return plainToInstance(StackDto, stacks, {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      throw this.errorHandler.handleServiceError(
        error,
        ProjectsService,
        ' stacks',
      );
    }
  }
}
