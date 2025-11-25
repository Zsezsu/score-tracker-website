import { Response, NextFunction } from "express";
import { Types } from "mongoose";
import { PlayerModel } from "../models/Player";
import { AuthenticatedRequest } from "../middleware/mockAuth";
import { AppError } from "../utils/errors";
import { logger } from "../utils/logger";
import { asyncHandler } from "../utils/asyncHandler";
import {
  createPlayerSchema,
  CreatePlayerInput,
} from "../../../packages/shared/src/schemas/player";

export const createPlayer = asyncHandler(
  async (
    req: AuthenticatedRequest,
    res: Response,
    _next: NextFunction
  ): Promise<void> => {
    if (!req.accountId) {
      throw new AppError("Not authenticated", 401);
    }

    const parsed: CreatePlayerInput = createPlayerSchema.parse(req.body);

    const createdByAccountId = new Types.ObjectId(req.accountId);

    try {
      const player = await PlayerModel.create({
        nickname: parsed.nickname,
        kind: parsed.kind ?? "guest",
        createdByAccountId,
      });

      res.status(201).json({
        id: player._id.toString(),
        nickname: player.nickname,
        kind: player.kind,
      });
    } catch (err: any) {
      if (err?.code === 11000) {
        logger.warn("Duplicate player nickname for owner", {
          nickname: parsed.nickname,
          accountId: req.accountId,
        });
        throw new AppError(
          "You already have a player with this nickname",
          409
        );
      }

      throw err;
    }
  }
);
