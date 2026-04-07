import { Module } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { ProjectsController } from './projects.controller';
import { WinstonLoggerService } from '../../logger/winston-logger.service';
import { ErrorHandlerService } from '../../common/services/error-handler.service';

@Module({
  providers: [ProjectsService, WinstonLoggerService, ErrorHandlerService],
  controllers: [ProjectsController],
})
export class ProjectsModule {}
