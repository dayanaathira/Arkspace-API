import { Controller, Get, HttpStatus, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ProfileService } from './profile.service';
import { ErrorHandlerService } from '../../common/services/error-handler.service';

@Controller('profile')
@ApiTags('profile')
export class ProfileController {
  constructor(
    private readonly profileService: ProfileService,
    private readonly errorHandler: ErrorHandlerService,
  ) {}

  @Get()
  async profileLists() {
    try {
      const result = await this.profileService.profileLists();
      return {
        statusCode: HttpStatus.OK,
        data: result,
      };
    } catch (error) {
      throw this.errorHandler.handleControllerError(
        error,
        ProfileController,
        ' profileLists',
      );
    }
  }

  @Get(':userId')
  async profileDetails(@Param('userId') userId: string) {
    try {
      const result = await this.profileService.profileDetails(userId);
      return {
        statusCode: HttpStatus.OK,
        data: result,
      };
    } catch (error) {
      throw this.errorHandler.handleControllerError(
        error,
        ProfileController,
        ' profileDetails',
      );
    }
  }

  @Get('education/:userId')
  async educations(@Param('userId') userId: string) {
    try {
      const result = await this.profileService.educations(userId);
      return {
        statusCode: HttpStatus.OK,
        data: result,
      };
    } catch (error) {
      throw this.errorHandler.handleControllerError(
        error,
        ProfileController,
        ' educations',
      );
    }
  }
}
