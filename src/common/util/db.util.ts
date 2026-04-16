import { HttpStatus } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { ErrorHandlerService } from '../services/error-handler.service';

interface BaseSeederItem {
  id: number;
  name?: string;
  remark?: string;
}

export class DbUtils {
  /**
   * Wrapper around findOne to Finds an entity of the specified class that matches the given condition.
   * If the entity is not found, it throws a custom error with a descriptive message.
   *
   * @template T - The type of the entity.
   * @param {new () => T} entityClass - The class of the entity to be found.
   * @param {any} condition - The condition used to find the entity (e.g., search criteria).
   * @param {EntityManager} em - The EntityManager instance used for database operations.
   * @param {ErrorHandlerService} errorHandler - The service responsible for handling errors.
   * @param options - load result options
   * @returns {Promise<T>} - A promise that resolves to the found entity of type T.
   * @throws {CustomError} - Throws a custom error if the entity is not found,
   *                         indicating the entity type and the search condition.
   *
   * @example
   * const user = await findEntityOrFail(User, { id: userId }, entityManager, errorHandler);
   * // Throws an error if the user with the specified id is not found.
   */
  public static async findEntityOrFail<T>(
    entityClass: new () => T,
    condition: any,
    em: EntityManager,
    errorHandler: ErrorHandlerService,
    options = {},
  ): Promise<T> {
    const entity = await em.findOne(entityClass, condition, options);

    if (!entity) {
      const conditionDetails = Object.entries(condition)
        .map(([key, value]) => `${String(key)}: ${value}`)
        .join(', ');

      errorHandler.throwCustomError(
        `${entityClass.name} with ${conditionDetails} not found`,
        HttpStatus.NOT_FOUND,
      );
    }

    return entity;
  }

  /**
   * A generic utility method for seeding data into the database.
   *
   * @param entityManager - The entity manager instance
   * @param entityClass - The entity class to seed data into
   * @param seedData - Array of data items to seed
   * @param options - Optional configuration for seeding
   * @returns Promise<void>
   */
  public static async seedEntityData<T extends BaseSeederItem>(
    entityManager: EntityManager,
    entityClass: new () => T,
    seedData: BaseSeederItem[],
    options: {
      uniqueFields?: (keyof BaseSeederItem)[]; // Fields to check for uniqueness
      skipCountCheck?: boolean; // Skip initial count check
    } = {},
  ): Promise<void> {
    const { uniqueFields = ['id'], skipCountCheck = false } = options;

    await entityManager.transactional(async (transactEm) => {
      // Skip count check if specified
      if (!skipCountCheck) {
        const existingCount = await transactEm.count(entityClass, {});
        if (existingCount === seedData.length) {
          return; // Early return if counts match
        }
      }

      await Promise.all(
        seedData.map(async (item) => {
          // Build where clause based on uniqueFields
          const whereClause = uniqueFields.reduce(
            (acc, field) => {
              acc[field] = item[field];
              return acc;
            },
            {} as Record<string, any>,
          );

          // Check if item exists
          const existing = await transactEm.findOne(entityClass, whereClause);

          // Create if doesn't exist
          if (!existing) {
            transactEm.create(entityClass, item);
          }
        }),
      );
    });
  }
}
