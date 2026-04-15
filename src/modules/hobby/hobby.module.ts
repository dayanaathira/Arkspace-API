import { Module } from '@nestjs/common';
import { HobbyService } from './hobby.service';
import { HobbyController } from './hobby.controller';
import { WinstonLoggerService } from '../../logger/winston-logger.service';
import { ErrorHandlerService } from '../../common/services/error-handler.service';

@Module({
  providers: [HobbyService, WinstonLoggerService, ErrorHandlerService],
  controllers: [HobbyController],
})
export class HobbyModule {}
