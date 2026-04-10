import { Module } from '@nestjs/common';
import { DbMigrationService } from './db-migration.service';
import { WinstonLoggerService } from '../../../logger/winston-logger.service';

@Module({
  providers: [
    DbMigrationService,
    WinstonLoggerService
  ],
  exports: [DbMigrationService],
})
export class DbMigrationModule {}
