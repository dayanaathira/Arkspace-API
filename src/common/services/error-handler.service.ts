import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ClassConstructor } from 'class-transformer';
import { WinstonLoggerService } from '../../logger/winston-logger.service';

/**
 * CustomError class extends the built-in Error class to include a status code and custom error message.
 */
export class CustomError extends Error {
  statusCode: number;
  customErrMsg: string;

  constructor(
    customErrMsg: string,
    statusCode: number = HttpStatus.INTERNAL_SERVER_ERROR,
  ) {
    super(customErrMsg);
    this.name = 'CustomError';
    this.statusCode = statusCode;
    this.customErrMsg = customErrMsg;
  }
}

@Injectable()
export class ErrorHandlerService {
  constructor(private readonly logger: WinstonLoggerService) {}

  /**
   * Handles and logs errors that occur within specified context.
   * @param error The error object to be handled.
   * @param contextClass The class constructor indicating the context in which the error occurred.
   * @param context A string indicating additional context information.
   * @throws Throws an HttpException with an appropriate status code and error message
   * based on the provided error object.
   */
  public handleControllerError<T>(
    error: any,
    contextClass: ClassConstructor<T>,
    context: string,
  ): void {
    this.logger.getLogger().error(error.message || error.customErrMsg, {
      label: contextClass.name + context,
    });

    throw new HttpException(
      error.customErrMsg || error.message || 'Internal Server Error',
      error.statusCode || HttpStatus.INTERNAL_SERVER_ERROR,
    );
  }

  /**
   * Throws a CustomError with the provided message and status code.
   * @param customErrMsg - The custom error message.
   * @param statusCode - The HTTP status code (default is 500 - Internal Server Error).
   * @throws CustomError - Always throws a CustomError with the provided details.
   */
  public throwCustomError(
    customErrMsg: string,
    statusCode: number = HttpStatus.INTERNAL_SERVER_ERROR,
  ): void {
    throw new CustomError(customErrMsg, statusCode);
  }

  /**
   * Handles service errors by determining the type of error and logging it appropriately.
   *
   * @template T - The type parameter for the context class.
   * @param {any} error - The error object that occurred during the service operation.
   * @param {ClassConstructor<T>} contextClass - The class constructor of the context in which the error occurred.
   * @param {string} context - Additional context information to be logged with the error.
   * @returns {Error} - The processed error, which is either a `CustomError` or a generic `Error`.
   *
   * This method checks if the error is an instance of `CustomError`. If so, it returns the error as is.
   * Otherwise, it checks if the error message corresponds to a database reference error.
   * If a database reference error is found, it creates and returns a `CustomError`
   * with a specific message and HTTP status.
   * If no specific error type is identified, it returns a generic `Error` with a default message.
   * The error is logged using the context class name and additional context information.
   */
  public handleServiceError<T>(
    error: any,
    contextClass: ClassConstructor<T>,
    context: string,
  ): Error {
    const refErrorMsg = this.dbReferenceError(error?.message);
    const rejectionError =
      error instanceof CustomError
        ? error
        : refErrorMsg
          ? new CustomError(
              `Invalid ${refErrorMsg.split('_').join(' ')} id`,
              HttpStatus.BAD_REQUEST,
            )
          : error?.message.includes('Duplicate entry')
            ? new CustomError(
                'A record with the same details already exists',
                HttpStatus.CONFLICT,
              )
            : new Error('DB or Query Error');

    this.logger
      .getLogger()
      .error(error.message, { label: contextClass.name + context });

    return rejectionError;
  }

  /**
   * Extracts the referenced database table name from an error message.
   *
   * @param {string} text - The error message text to be parsed.
   * @returns {string | null} - The name of the referenced database table if found, otherwise `null`.
   *
   * This method uses a regular expression to search for the name of the referenced database table
   * within the provided error message text. The expected format is that the table name is enclosed
   * within backticks (`) following the keyword 'REFERENCES'. If a match is found, it returns the
   * table name. If no match is found, it returns `null`.
   */
  public dbReferenceError(text: string): string | null {
    const regex = /(?<=REFERENCES `)([^`]+)/;
    const match = text.match(regex);

    return match ? match[1] : null;
  }
}
