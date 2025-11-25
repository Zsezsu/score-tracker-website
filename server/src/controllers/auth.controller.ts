import { Response } from "express";
import { AuthAccountModel } from "../models/AuthAccount";
import { AuthenticatedRequest } from "../middleware/mockAuth";

export async function getMe(
  req: AuthenticatedRequest,
  res: Response
): Promise<void> {
  if (!req.accountId) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }

  const account = await AuthAccountModel.findById(req.accountId).lean();

  if (!account) {
    res.status(401).json({ error: "Session invalid" });
    return;
  }

  res.json({
    id: account._id,
    displayName: account.displayName,
    email: account.email,
    provider: account.provider,
  });
}
