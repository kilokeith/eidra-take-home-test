import { HTTPException } from "hono/http-exception";

export { HTTPException };

export class ApiErrorError extends Error {
  public readonly statusCode: number;
  public readonly errorCode: string;

  constructor(message: string, statusCode: number = 500, errorCode: string = "GENERIC_ERROR") {
    super(message); // Call the parent Error constructor
    this.name = "CustomAppError"; // Set the name of the error for identification

    // Set the prototype explicitly for proper `instanceof` checks in older environments
    Object.setPrototypeOf(this, ApiErrorError.prototype);

    this.statusCode = statusCode;
    this.errorCode = errorCode;
  }
}

export const UnauthorizedException = new ApiErrorError("Unauthorized", 401, "UNAUTHORIZED");
