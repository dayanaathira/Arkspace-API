import { Module } from '@nestjs/common';
import { ProfileService } from './profile.service';
import { ProfileController } from './profile.controller';
import { WinstonLoggerService } from '../../logger/winston-logger.service';
import { ErrorHandlerService } from '../../common/services/error-handler.service';

@Module({
  providers: [ProfileService, WinstonLoggerService, ErrorHandlerService],
  controllers: [ProfileController],
})
export class ProfileModule {}
