import { Request, Response } from "express";
import { findOrCreateUserFromToken } from "../services/user.service";

export const getMe = async (req: Request, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }

  const user = await findOrCreateUserFromToken(req.user);
  res.json({ user });
};
