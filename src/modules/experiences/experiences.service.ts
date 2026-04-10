import { HttpStatus, Injectable } from '@nestjs/common';
import { ErrorHandlerService } from '../../common/services/error-handler.service';
import { DefaultExperiencesDto, ExperiencesDto } from './dto/experience.dto';
import { plainToInstance } from 'class-transformer';
import { EntityManager, wrap } from '@mikro-orm/core';
import { Experience } from './entities/experience.entity';
import { Profile } from '../profile/entities/profile.entity';

@Injectable()
export class ExperiencesService {
  constructor(
    private readonly em: EntityManager,
    private readonly errorHandler: ErrorHandlerService,
  ) {}

  async getExperiences(userId: string): Promise<DefaultExperiencesDto[]> {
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

      const experiences = await this.em.find(Experience, {
        profile: profile.id,
      });

      return plainToInstance(DefaultExperiencesDto, experiences, {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      throw this.errorHandler.handleServiceError(
        error,
        ExperiencesService,
        ' getExperiences',
      );
    }
  }

  async getExperiencesDetails(
    userId: string,
    experienceId: number,
  ): Promise<ExperiencesDto> {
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

      const experiences = await this.em.findOne(
        Experience,
        {
          profile: profile.id,
          id: experienceId,
        },
        {
          populate: ['details', 'experienceStack', 'experienceStack.stack'],
        },
      );

      if (!experiences)
        throw this.errorHandler.throwCustomError(
          'Experience not found',
          HttpStatus.NOT_FOUND,
        );

      const obj = wrap(experiences).toObject();
      const mapped = {
        ...obj,
        experienceStack: Array.isArray(obj.experienceStack)
          ? obj.experienceStack.map((ps: any) => ps.stack)
          : [],
      };

      return plainToInstance(ExperiencesDto, mapped, {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      throw this.errorHandler.handleServiceError(
        error,
        ExperiencesService,
        ' getExperiences',
      );
    }
  }
}
