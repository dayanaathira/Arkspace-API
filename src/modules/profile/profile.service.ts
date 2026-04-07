import { HttpStatus, Injectable } from '@nestjs/common';
import { ErrorHandlerService } from '../../common/services/error-handler.service';
import { ProfileDto } from './dto/profile.dto';
import { plainToInstance } from 'class-transformer';
import { link } from 'fs';
import { EducationDto } from './dto/education.dto';

@Injectable()
export class ProfileService {
  constructor(private readonly errorHandler: ErrorHandlerService) {}

  async profileLists(): Promise<ProfileDto[]> {
    try {
      const profile = [
        {
          userId: 'uu-id-123-dasd343534-sfsda-dsad',
          name: 'Nor Dayana Athira Binti Mohamad Toel',
          email: 'dayanaathira@gmail.com',
          phoneNo: '+601111245884',
          github: 'https://github.com/dayanaathira',
          linkedin: 'https://www.linkedin.com/in/dayanaathira/',
          location: 'Cyberjaya, Malaysia',
          stack: 'Node.js, NestJS, TypeScript',
          role: 'Backend Software Developer',
          experience: '3+ years',
          status: {
            id: 2,
            name: 'Open To Work',
          },
        },
      ];

      return plainToInstance(ProfileDto, profile, {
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
      if (userId !== 'uu-id-123-dasd343534-sfsda-dsad') {
        throw this.errorHandler.throwCustomError(
          'User not found',
          HttpStatus.NOT_FOUND,
        );
      }

      const profile = {
        userId: 'uu-id-123-dasd343534-sfsda-dsad',
        name: 'Nor Dayana Athira Binti Mohamad Toel',
        email: 'dayanaathira@gmail.com',
        phoneNo: '+601111245884',
        github: 'https://github.com/dayanaathira',
        linkedin: 'https://www.linkedin.com/in/dayanaathira/',
        location: 'Cyberjaya, Malaysia',
        stack: [
          {
            id: 1,
            name: 'Node.js',
          },
          {
            id: 2,
            name: 'NestJS',
          },
          {
            id: 3,
            name: 'TypeScript',
          },
        ],
        role: 'Backend Software Developer',
        experience: '3+ years',
        status: {
          id: 2,
          name: 'Open To Work',
        },
      };

      return plainToInstance(ProfileDto, profile, {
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
      if (userId !== 'uu-id-123-dasd343534-sfsda-dsad') {
        throw this.errorHandler.throwCustomError(
          'User not found',
          HttpStatus.NOT_FOUND,
        );
      }

      const educations = [
        {
          id: 1,
          name: 'Universiti Teknologi MARA (UiTM) - Tapah',
          degree: 'Bachelor of Computer Science (Hons)',
          fieldOfStudy: 'Computer Science',
          startDate: '2020',
          endDate: '2022',
        },
        {
          id: 2,
          name: 'Universiti Teknologi MARA (UiTM) - Segamat',
          degree: 'Diploma in Computer Science',
          fieldOfStudy: 'Computer Science',
          startDate: '2017',
          endDate: '2020',
        },
      ];

      return plainToInstance(EducationDto, educations, {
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
