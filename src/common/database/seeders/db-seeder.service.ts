import { Seeder } from '@mikro-orm/seeder';
import { Injectable } from '@nestjs/common';
import { EntityManager, MikroORM } from '@mikro-orm/postgresql';
import { WinstonLoggerService } from '../../../logger/winston-logger.service';
import { HobbyCategorySeeder } from './seeds/hobby-category.seeder';
import { ProfiencySeeder } from './seeds/profiency.seeder';

@Injectable()
export class DbSeederService extends Seeder {
  constructor(
    private readonly orm: MikroORM,
    private readonly logger: WinstonLoggerService,
  ) {
    super();
  }

  /**
   * Runs the seeding process for all defined seeders in a specific order.
   * and automatically call flush and clear after the run has completed.
   *
   * @param entityManager - The entity manager instance used to interact with the database.
   *
   * @returns A Promise that resolves when the seeding process is complete.
   */
  async run(entityManager: EntityManager): Promise<void> {
    return this.call(entityManager, [
     HobbyCategorySeeder,
     ProfiencySeeder
    ]);
  }

  /**
   * Call the run method to initiate the seeding process.
   *
   * @returns A Promise that resolves when the seeding process is complete.
   *
   * @throws Error if there is an issue during the seeding process.
   */
  async runSeeder(): Promise<void> {
    try {
      this.logger.getLogger().info('Seeding init...', {
        label: DbSeederService.name + ' runSeeder',
      });

      await this.run(this.orm.em);

      this.logger.getLogger().info('Seeding completed.', {
        label: DbSeederService.name + ' runSeeder',
      });
    } catch (error) {
      this.logger.getLogger().error('Error running Seeders:', {
        label: DbSeederService.name + ' runSeeder',
      });
      throw error;
    }
  }
}
