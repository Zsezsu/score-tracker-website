import { Request, Response, NextFunction, RequestHandler } from "express";

/**
 * Wraps an async Express handler and forwards errors to `next`.
 * This lets us avoid try/catch in every controller.
 */
export function asyncHandler(
  handler: (req: Request, res: Response, next: NextFunction) => Promise<void>
): RequestHandler {
  return (req, res, next) => {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
}
