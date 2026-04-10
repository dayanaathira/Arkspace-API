import { Module } from '@nestjs/common';
import { DbSeederService } from './db-seeder.service';
import { WinstonLoggerService } from '../../../logger/winston-logger.service';

@Module({
  providers: [
    DbSeederService,
    WinstonLoggerService
  ],
  exports: [DbSeederService],
})
export class DbSeederModule {}
