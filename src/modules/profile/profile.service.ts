import { HttpStatus, Injectable } from '@nestjs/common';
import { ErrorHandlerService } from '../../common/services/error-handler.service';
import { DefaultProfileDto, ProfileDto } from './dto/profile.dto';
import { plainToInstance } from 'class-transformer';
import { EducationDto } from './dto/education.dto';
import { EntityManager, QueryOrder, wrap } from '@mikro-orm/postgresql';
import { Profile } from './entities/profile.entity';
import { Education } from './entities/education.entity';

@Injectable()
export class ProfileService {
  constructor(
    private readonly em: EntityManager,
    private readonly errorHandler: ErrorHandlerService,
  ) {}

  async profileLists(): Promise<DefaultProfileDto[]> {
    try {
      const profile = await this.em.find(
        Profile,
        {},
        { orderBy: { createdAt: QueryOrder.DESC } },
      );

      return plainToInstance(DefaultProfileDto, profile, {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      throw this.errorHandler.handleServiceError(
        error,
        ProfileService,
        ' profileLists',
      );
    }
  }

  async profileDetails(userId: string): Promise<ProfileDto> {
    try {
      if (!userId) {
        throw this.errorHandler.throwCustomError(
          'Mising userId',
          HttpStatus.BAD_REQUEST,
        );
      }

      const profile = await this.em.findOne(
        Profile,
        { userId },
        {
          populate: ['profileStacks', 'status', 'profileStacks.stack'],
        },
      );

      if (!profile)
        throw this.errorHandler.throwCustomError(
          'Profile not found',
          HttpStatus.NOT_FOUND,
        );

      const profileObj = wrap(profile).toObject();
      const mapped = {
        ...profileObj,
        profileStacks: Array.isArray(profileObj.profileStacks)
          ? profileObj.profileStacks.map((ps: any) => ps.stack)
          : [],
      };

      return plainToInstance(ProfileDto, mapped, {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      throw this.errorHandler.handleServiceError(
        error,
        ProfileService,
        ' profileDetails',
      );
    }
  }

  async educations(userId: string): Promise<EducationDto[]> {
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

      const userEducation = await this.em.find(Education, {
        profile: profile.id,
      });

      return plainToInstance(EducationDto, userEducation, {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      throw this.errorHandler.handleServiceError(
        error,
        ProfileService,
        ' educations',
      );
    }
  }
}
