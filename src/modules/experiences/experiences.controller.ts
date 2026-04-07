import { Controller, Get, HttpStatus, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ExperiencesService } from './experiences.service';
import { ErrorHandlerService } from '../../common/services/error-handler.service';

@Controller('experiences')
@ApiTags('Experiences')
export class ExperiencesController {
  constructor(
    private readonly experiencesService: ExperiencesService,
    private readonly errorHandler: ErrorHandlerService,
  ) {}

  @Get(':userId')
  async getExperiences(@Param('userId') userId: string) {
    try {
      const result = await this.experiencesService.getExperiences(userId);
      return {
        statusCode: HttpStatus.OK,
        data: result,
      };
    } catch (error) {
      this.errorHandler.handleControllerError(
        error,
        ExperiencesController,
        ' getExperiences',
      );
    }
  }

  @Get(':id/:userId')
  async getExperienceDetails(
    @Param('userId') userId: string,
    @Param('id') id: number,
  ) {
    try {
      const result = await this.experiencesService.getExperiencesDetails(
        userId,
        id,
      );
      return {
        statusCode: HttpStatus.OK,
        data: result,
      };
    } catch (error) {
      this.errorHandler.handleControllerError(
        error,
        ExperiencesController,
        ' getExperienceDetails',
      );
    }
  }
}
