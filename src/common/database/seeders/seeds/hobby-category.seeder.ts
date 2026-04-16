import { Seeder } from '@mikro-orm/seeder';
import { EntityManager } from '@mikro-orm/postgresql';
import { DbUtils } from '../../../util/db.util';
import { HobbyCategory } from '../../../../modules/hobby/entities/hobby-category.entity';

/**
 * This class is responsible for seeding Hobby Category into the database.
 * It checks for existing and creates new ones if necessary.
 *
 * @param entityManager - The entity manager instance used to interact with the database.
 * @returns A Promise that resolves when the seeding process is complete.
 */
export class HobbyCategorySeeder extends Seeder {
  async run(entityManager: EntityManager): Promise<void> {
    const HobbyCategoryList = [
      {
        id: 1,
        name: 'Outside the Office',
        description: 'outside',
        createdBy: 'ARKSPACE SYSTEM',
      },
      {
        id: 2,
        name: 'Future Dreams',
        description: 'dreams',
        createdBy: 'ARKSPACE SYSTEM',
      },
    ];

    await DbUtils.seedEntityData(
      entityManager,
      HobbyCategory,
      HobbyCategoryList,
      {
        skipCountCheck: true,
      },
    );
  }
}
