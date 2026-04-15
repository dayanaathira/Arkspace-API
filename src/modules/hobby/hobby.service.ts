import { EntityManager, p, wrap } from '@mikro-orm/postgresql';
import { HttpStatus, Injectable } from '@nestjs/common';
import { ErrorHandlerService } from '../../common/services/error-handler.service';
import { HobbyDto } from './dto/hobby.dto';
import { Hobby } from './entities/hobby.entity';
import { ProfileDto } from '../profile/dto/profile.dto';
import { Profile } from '../profile/entities/profile.entity';
import { plainToInstance } from 'class-transformer';
import { AddHobbyDto } from './dto/add-hobby.dto';
import { HobbyCategory } from './entities/hobby-category.entity';

@Injectable()
export class HobbyService {
  constructor(
    private readonly em: EntityManager,
    private readonly errorHandler: ErrorHandlerService,
  ) {}

  /**
   * Find a profile by its userId.
   * @throws {CustomError} - If the profile is not found, it throws a CustomError with a NOT_FOUND status code.
   * @param {string} userId - The userId of the profile to find.
   * @returns {Promise<ProfileDto>} - The found profile in its DTO form.
   */
  private async findProfile(userId: string): Promise<ProfileDto> {
    try {
      const profile = await this.em.findOne(Profile, { userId });

      if (!profile)
        throw this.errorHandler.throwCustomError(
          'Profile not found',
          HttpStatus.NOT_FOUND,
        );

      return plainToInstance(ProfileDto, wrap(profile).toObject(), {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      throw this.errorHandler.handleServiceError(
        error,
        HobbyService,
        ' findProfile',
      );
    }
  }

  /**
   * Add a hobby to a profile.
   * @throws {CustomError} - If there is an error during the process, it throws a CustomError with a BAD_REQUEST status code.
   * @param {AddHobbyDto} addHobbyDto - The DTO containing the hobby details to add.
   * @returns {Promise<HobbyDto>} - The added hobby in its DTO form.
   */
  async addHobby(addHobbyDto: AddHobbyDto): Promise<HobbyDto> {
    try {
      const profile = await this.findProfile(addHobbyDto.userId);
      const category = await this.em.getReference(
        HobbyCategory,
        addHobbyDto.categoryId,
      );
      const hobby = await this.em.create(Hobby, {
        category: category,
        description: addHobbyDto.description,
        profile: profile.id,
        createdAt: new Date(),
      });
      await this.em.persist(hobby).flush();

      return plainToInstance(HobbyDto, wrap(hobby).toObject(), {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      throw this.errorHandler.handleServiceError(
        error,
        HobbyService,
        ' addHobby',
      );
    }
  }

  /**
   * Retrieve a list of hobbies for a given userId.
   * @param {string} userId - The userId of the profile to retrieve hobbies from.
   * @returns {Promise<{ list: HobbyDto[]; count: number }>} - A promise that resolves to an object containing the list of hobbies and the count of hobbies.
   * @throws {CustomError} - If an error occurs while retrieving the profile or hobbies, it throws a CustomError with the appropriate status code.
   */
  async hobbies(userId: string): Promise<{ list: HobbyDto[]; count: number }> {
    try {
      const profile = await this.findProfile(userId);
      const [hobbies, count] = await this.em.findAndCount(Hobby, {
        profile: profile.id,
      }, { populate: ['category'] });

      const list = plainToInstance(
        HobbyDto,
        hobbies.map((h) => wrap(h).toObject()),
        { excludeExtraneousValues: true },
      );

      return { list: list, count: count };
    } catch (error) {
      console.log(error);
      throw this.errorHandler.handleServiceError(
        error,
        HobbyService,
        ' hobbies',
      );
    }
  }

  /**
   * Removes a hobby from a profile.
   * @throws {CustomError} - If the profile or hobby is not found, it throws a CustomError with a NOT_FOUND status code.
   * @param {string} userId - The userId of the profile to remove the hobby from.
   * @param {number} hobbyId - The id of the hobby to remove.
   */
  async removeHobby(userId: string, hobbyId: number): Promise<void> {
    try {
      const profile = await this.findProfile(userId);
      const hobby = await this.em.findOne(Hobby, {
        id: hobbyId,
        profile: profile.id,
      });
      if (!hobby)
        throw this.errorHandler.throwCustomError(
          'Hobby not found',
          HttpStatus.NOT_FOUND,
        );

      await this.em.nativeDelete(Hobby, { id: hobbyId });
    } catch (error) {
      throw this.errorHandler.handleServiceError(
        error,
        HobbyService,
        ' removeHobby',
      );
    }
  }
}
