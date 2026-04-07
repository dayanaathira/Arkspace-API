import { Module } from '@nestjs/common';
import { ExperiencesService } from './experiences.service';
import { ExperiencesController } from './experiences.controller';
import { WinstonLoggerService } from '../../logger/winston-logger.service';
import { ErrorHandlerService } from '../../common/services/error-handler.service';

@Module({
  providers: [ExperiencesService, WinstonLoggerService, ErrorHandlerService],
  controllers: [ExperiencesController]
})
export class ExperiencesModule {}
