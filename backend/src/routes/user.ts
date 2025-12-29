import { Router } from "express";
import { AppDataSource } from "../index";
import { User } from "../entities/User";
import { authMiddleware } from "../middlewares/auth.middleware";
import { roleMiddleware } from "../middlewares/role.middleware";

const router = Router();

router.get(
  "/",
  authMiddleware,
  roleMiddleware(["admin"]),
  async (_req, res) => {
    const userRepo = AppDataSource.getRepository(User);
    const users = await userRepo.find();
    res.json(users);
  }
);

router.post(
  "/",
  authMiddleware,
  roleMiddleware(["admin"]),
  async (req, res) => {
    const userRepo = AppDataSource.getRepository(User);
    const user = userRepo.create(req.body);
    const saveUser = await userRepo.save(user);
    res.status(201).json(saveUser);
  }
);

export default router;
