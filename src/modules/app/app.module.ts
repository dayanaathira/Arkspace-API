import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { WinstonLoggerService } from '../../logger/winston-logger.service';
import { ProfileModule } from '../profile/profile.module';
import { ProjectsModule } from '../projects/projects.module';
import { ExperiencesModule } from '../experiences/experiences.module';
import { DbMigrationService } from '../../common/database/db-migration/db-migration.service';
import config from '../../../mikro-orm.config';

@Module({
  imports: [
    MikroOrmModule.forRoot(config),
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ProfileModule,
    ProjectsModule,
    ExperiencesModule,
  ],
  controllers: [AppController],
  providers: [AppService, WinstonLoggerService, DbMigrationService],
})
export class AppModule {}
