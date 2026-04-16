import { format } from 'sql-formatter';
import { SeedManager } from '@mikro-orm/seeder';
import { defineConfig } from '@mikro-orm/postgresql';
import { TsMorphMetadataProvider } from '@mikro-orm/reflection';
import { Migrator, TSMigrationGenerator } from '@mikro-orm/migrations';

import { Logger } from '@nestjs/common';
const logger = new Logger('MikroOrm');

/**
 * @extends TSMigrationGenerator
 * It filters SQL migration diffs based on a predefined list of included tables, allowing for more granular control over
 * which changes are applied during migrations.
 */
class CustomMigrationGenerator extends TSMigrationGenerator {
  /**
   * An array of table names that will be included in the migration generation process. Only changes related to
   * these tables will be reflected in the generated migration files.
   * */
  private includedTables = [
    'profile',
    'stack',
    'status',
    'education',
    'projects',
    'details',
    'experience',
    'profile_stack',
    'project_stack',
    'experience_stack',
    'hobby',
    'hobby_category',
    'profiency'
  ];

  /**
   * Generates a migration file based on the provided class name and the SQL diff.
   * The diff is filtered to include only the changes related to the included tables.
   * */
  generateMigrationFile(
    className: string,
    diff: { up: string[]; down: string[] },
  ): string {
    const filteredDiff = this.filterDiff(diff);
    return super.generateMigrationFile(className, filteredDiff);
  }

  /**
   * Filters the provided SQL diff to include only the statements that involve the tables specified in the
   * includedTables property. Returns an object containing  the filtered 'up' and 'down' SQL statements.
   * */
  private filterDiff(diff: { up: string[]; down: string[] }): {
    up: string[];
    down: string[];
  } {
    const filteredUp = diff.up.filter((sql) =>
      this.includedTables.some(
        (table) => sql.includes(`"${table}"`) || sql.includes(`${table}`),
      ),
    );
    const filteredDown = diff.down.filter((sql) =>
      this.includedTables.some(
        (table) => sql.includes(`"${table}"`) || sql.includes(`${table}`),
      ),
    );
    return { up: filteredUp, down: filteredDown };
  }

  /**
   * Formats the provided SQL statement for PostgreSQL and replaces default 'NULL' values with the correct syntax.
   * It also ensures proper indentation by padding the left side  of the SQL statement. Calls the parent class's
   * createStatement method to finalize the creation of the statement.
   * */
  createStatement(sql: string, padLeft: number): string {
    sql = format(sql, { language: 'postgresql' }); // Changed from mariadb to postgresql
    sql = sql
      .replace(/default 'NULL'/gi, 'default NULL')
      .replace(/`([^`]+)`/g, '"$1"');
    return super.createStatement(sql.replace(/\n/g, ' '), padLeft);
  }
}

/**
 * Configuration object for PostgreSQL database connection and migrations setup.
 * @remarks
 * This configuration object is used to define database connection parameters,
 * entity and migrations paths, and other related settings.
 *
 * @returns {import("mikro-orm").MikroORMOptions} The MikroORM configuration object.
 */
export default defineConfig({
  dbName: process.env.DB_NAME, // The name of the database
  user: process.env.DB_USER, // The username for database authentication
  password: process.env.DB_PASS, // The password for database authentication
  host: process.env.DB_HOST, // The hostname of the database server
  port: parseInt(process.env.DB_PORT!), // The port number of the database server
  metadataProvider: TsMorphMetadataProvider, // use ts-morph to read entities Ts files to detect all types
  metadataCache: { enabled: false }, // disable cache to always pick up entity changes
  schema: process.env.DB_SCHEMA, // Override default postgres schema
  // logger: logger.log.bind(logger), // The logger function for logging db queries, disable in prod!
  // debug: true,
  pool: {
    min: 2, // Minimum connections in the pool
    max: 10, // Maximum connections in the pool
    idleTimeoutMillis: 30000, // Close idle connections after 30 seconds
  },
  // debug: true,                                         // Enable debug mode
  entities: ['./dist/**/*.entity.js'], // File paths for entity definitions (compiled)
  entitiesTs: ['src/**/*.entity.ts'], // File paths for entity definitions (source)
  extensions: [
    SeedManager, // Handle seeding of data to db
    Migrator, // Handle migrations, generate, apply and revert
  ],
  migrations: {
    // Migrations options
    tableName: 'mikro_orm_migrations_arkspace', // Name of the migrations table in the database
    glob: '!(*.d).{js,ts}', // Glob pattern to match migrations files
    path: 'dist/migrations', // Path to the migrations files (compiled)
    pathTs: 'migrations', // Path to the migrations files (source)
    transactional: true, // Whether migrations should run within transactions
    disableForeignKeys: false, // Whether to disable foreign key checks during migrations
    allOrNothing: true, // Whether to roll back all migrations in case of failure
    dropTables: true, // Whether to drop all tables before running migrations
    safe: false, // Whether to perform safe migrations (dry-run)
    snapshot: true, // Whether to create a snapshot of the database before migrations
    emit: 'ts', // Language to emit (js or ts)
    generator: CustomMigrationGenerator, // migrations generator, e.g. to allow custom formatting
    snapshotName: '.snapshot-arkspace', // snapshot file name for stability across envs
  },
});
