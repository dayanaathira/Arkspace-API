import { Seeder } from '@mikro-orm/seeder';
import { EntityManager } from '@mikro-orm/postgresql';
import { DbUtils } from '../../../util/db.util';
import { Profiency } from '../../../../modules/profile/entities/profiency.entity';

/**
 * This class is responsible for seeding Profiency into the database.
 * It checks for existing and creates new ones if necessary.
 *
 * @param entityManager - The entity manager instance used to interact with the database.
 * @returns A Promise that resolves when the seeding process is complete.
 */
export class ProfiencySeeder extends Seeder {
  async run(entityManager: EntityManager): Promise<void> {
    const ProfiencyList = [
      {
        id: 1,
        name: 'Beginner',
        description: 'beginner',
        createdBy: 'ARKSPACE SYSTEM',
      },
      {
        id: 2,
        name: 'Intermediate',
        description: 'intermediate',
        createdBy: 'ARKSPACE SYSTEM',
      },
      {
        id: 3,
        name: 'Expert',
        description: 'expert',
        createdBy: 'ARKSPACE SYSTEM',
      },
    ];

    await DbUtils.seedEntityData(
      entityManager,
      Profiency,
      ProfiencyList,
      {
        skipCountCheck: true,
      },
    );
  }
}
