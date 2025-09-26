import { SelectQueryBuilder } from "typeorm";

// Custom error classes
export class HttpError extends Error {
  public status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export abstract class BaseService {
  // Error handlers
  protected _getBadRequestError(message: string) {
    throw new HttpError(400, message);
  }
  protected _getForbiddenError(message: string) {
    throw new HttpError(403, message);
  }
  protected _getInternalServerError(message: string) {
    throw new HttpError(500, message);
  }
  protected _getConflictError(message: string) {
    throw new HttpError(409, message);
  }
  protected _getUpgradeRequiredError(message: string) {
    throw new HttpError(426, message);
  }
  protected _getNotFoundError(message: string) {
    throw new HttpError(404, message);
  }
  protected _getUnauthorizedError(message: string) {
    throw new HttpError(401, message);
  }

  // Pagination
  protected async _paginate(
    queryBuilder: SelectQueryBuilder<any>,
    { limit = 10, page = 1 }: { limit?: number; page?: number }
  ) {
    const [items, totalItems] = await queryBuilder
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    const totalPages = Math.ceil(totalItems / limit) || 1;

    return {
      items,
      meta: {
        totalItems,
        totalPages,
        currentPage: page,
        itemsPerPage: limit,
      },
    };
  }

  // Sorting
  public buildSortParams<T extends object>(param: string) {
    if (typeof param === "string" && param.startsWith("-")) {
      return [param.slice(1) as keyof T, "DESC"] as [keyof T, "DESC"];
    }
    return [param as keyof T, "ASC"] as [keyof T, "ASC"];
  }

  // Central error handler
  protected customErrorHandle(error: any) {
    switch (error.status || error.code || error.name) {
      case 400:
        return this._getBadRequestError(error.message);
      case 401:
        return this._getUnauthorizedError(error.message);
      case 403:
        return this._getForbiddenError(error.message);
      case 404:
        return this._getNotFoundError(error.message);
      case 409:
        return this._getConflictError(error.message);
      case 426:
        return this._getUpgradeRequiredError(error.message);
      case "ER_DUP_ENTRY": // MySQL duplicate key
        return this._getBadRequestError("Duplicate key exists");
      case "ER_NO_REFERENCED_ROW":
        return this._getBadRequestError("Foreign key constraint fails");
      default:
        return this._getInternalServerError(
          error.message || "Something went wrong"
        );
    }
  }
}
