import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './modules/app/app.module';
import morgan from 'morgan';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { Logger, ValidationPipe, VersioningType } from '@nestjs/common';
import { WinstonLoggerService } from './logger/winston-logger.service';
import { MikroORM, RequestContext } from '@mikro-orm/core';
import { DbMigrationService } from './common/database/db-migration/db-migration.service';
import { NextFunction } from 'express';
import { DbSeederService } from './common/database/seeders/db-seeder.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    // enabled log level
    logger: ['error', 'warn', 'log'],
  });

  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: ['1'],
  });

  app.setGlobalPrefix(process.env.GLOBAL_PREFIX || 'arkspace/v1');

  if (process.env.SWAGGER === 'true') {
    const config = new DocumentBuilder()
      .setTitle('Arkspace API')
      .setDescription('Arkspace API Documentation')
      .setVersion('1.0')
      .addBearerAuth()
      .build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup(
      `${process.env.GLOBAL_PREFIX}/api-docs`,
      app,
      document,
      {
        customSiteTitle: 'Arkspace API Docs',
      },
    );
  }

  const configService = app.get(ConfigService);
  const port = configService.getOrThrow<number>('PORT');

  app.enableCors({
    exposedHeaders: ['Content-Disposition'],
  });
  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true }));

  const winstonLoggerService = app.get(WinstonLoggerService);
  const morganMiddleware = morgan(
    ':method :url :status :res[content-length] - :response-time ms',
    {
      stream: {
        // Configure Morgan to use our custom logger with the http severity
        write: (message) =>
          winstonLoggerService
            .getLogger()
            .child({ label: 'API' })
            .http(message.trim()),
      },
    },
  );
  app.use(morganMiddleware);

  const orm = app.get(MikroORM);
  app.use(function (req: Request, res: Response, next: NextFunction) {
    RequestContext.create(orm.em, next);
  });

  const dbMigrationService = app.get(DbMigrationService);

  const dbSeederService = app.get(DbSeederService);

  // Checking application
  try {
    await dbMigrationService.runMigrations();

    await dbSeederService.runSeeder();

    await app.listen(port, () => {
      Logger.log(`Server is listening on port: ${port}`);
    });
  } catch (error) {
    Logger.error(
      `Error starting application:`,
      error instanceof Error ? error.message : error,
    );
    process.exit(1);
  }
}
bootstrap();
