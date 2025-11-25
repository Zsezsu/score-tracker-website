import { Request, RequestHandler } from "express";
import { AuthAccountModel, AuthAccountDocument } from "../models/AuthAccount";

export interface AuthenticatedRequest extends Request {
  accountId?: string;
}

let cachedAccountId: string | null = null;

export const mockAuth: RequestHandler = async (req, _res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;

    if (cachedAccountId) {
      authReq.accountId = cachedAccountId;
      return next();
    }

    const provider = "mock";
    const providerId = "demo-user";

    let account: AuthAccountDocument | null = await AuthAccountModel.findOne({
      provider,
      providerId,
    });

    if (!account) {
      account = await AuthAccountModel.create({
        provider,
        providerId,
        email: "demo@example.com",
        displayName: "Demo User",
      });
    }

    cachedAccountId = account._id.toString();
    authReq.accountId = cachedAccountId;

    return next();
  } catch (err) {
    return next(err);
  }
};
