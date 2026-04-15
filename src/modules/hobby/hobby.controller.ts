import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  Post,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ErrorHandlerService } from '../../common/services/error-handler.service';
import { HobbyService } from './hobby.service';
import { AddHobbyDto } from './dto/add-hobby.dto';

@Controller('hobby')
@ApiTags('Hobby')
export class HobbyController {
  constructor(
    private readonly hobbyService: HobbyService,
    private readonly errorHandler: ErrorHandlerService,
  ) {}

  @Get(':userId')
  async hobbies(@Param('userId') userId: string) {
    try {
      const result = await this.hobbyService.hobbies(userId);
      return {
        statusCode: HttpStatus.OK,
        data: result.list,
        total: result.count,
      };
    } catch (error) {
      throw this.errorHandler.handleControllerError(
        error,
        HobbyController,
        'hobbies',
      );
    }
  }

  @Post()
  async addHobby(@Body() addHobbyDto: AddHobbyDto) {
    try {
      const result = await this.hobbyService.addHobby(addHobbyDto);
      return {
        statusCode: HttpStatus.OK,
        data: result,
      };
    } catch (error) {
      throw this.errorHandler.handleControllerError(
        error,
        HobbyController,
        'addHobby',
      );
    }
  }

  @Delete(':userId/:id')
  async removeHobby(@Param('userId') userId: string, @Param('id') id: number) {
    try {
      await this.hobbyService.removeHobby(userId, id);
      return {
        statusCode: HttpStatus.OK,
        message: 'Hobby deleted successfully',
      };
    } catch (error) {
      throw this.errorHandler.handleControllerError(
        error,
        HobbyController,
        'removeHobby',
      );
    }
  }
}
