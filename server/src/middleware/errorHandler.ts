import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/errors";
import { logger } from "../utils/logger";

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (process.env.NODE_ENV !== "test") {
    logger.error(err);
  }

  let statusCode = 500;
  let message = "Internal server error";
  let details: unknown;

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
    details = err.details;
  } else if (err instanceof Error) {
    message = err.message || message;
  }

  const responseBody: Record<string, unknown> = {
    error: message,
  };

  if (details && process.env.NODE_ENV !== "production") {
    responseBody.details = details;
  }

  if (process.env.NODE_ENV === "development" && err instanceof Error) {
    responseBody.stack = err.stack;
  }

  res.status(statusCode).json(responseBody);
}
