import { Controller, Get, HttpStatus, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ErrorHandlerService } from '../../common/services/error-handler.service';
import { ProjectsService } from './projects.service';

@Controller('projects')
@ApiTags('Projects')
export class ProjectsController {
  constructor(
    private readonly projectsService: ProjectsService,
    private readonly errorHandler: ErrorHandlerService,
  ) {}

  @Get(':userId')
  async getProjects(@Param('userId') userId: string) {
    try {
      const result = await this.projectsService.getProjects(userId);
      return {
        statusCode: HttpStatus.OK,
        data: result,
      };
    } catch (error) {
      throw this.errorHandler.handleControllerError(
        error,
        ProjectsController,
        ' getProjects',
      );
    }
  }

  @Get('stack/:userId')
  async stacks(@Param('userId') userId: string) {
    try {
      const result = await this.projectsService.stacks(userId);
      return {
        statusCode: HttpStatus.OK,
        data: result,
      };
    } catch (error) {
      throw this.errorHandler.handleControllerError(
        error,
        ProjectsController,
        ' stacks',
      );
    }
  }
}
