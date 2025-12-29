import { Request, Response, NextFunction } from "express";
import { AppDataSource } from "../index";
import { User } from "../entities/User";

export const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const userId = req.header("x-user-id");

  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const userRepo = AppDataSource.getRepository(User);

  const user = await userRepo.findOneBy({
    id: Number(userId),
  });

  if (!user) {
    return res.status(401).json({ message: "Invalid user" });
  }

  (req as any).user = user;

  next();
};
