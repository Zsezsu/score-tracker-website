import { Application } from "express";
import authRoutes from "./auth.routes";
import playersRouter from "./players.routes";

export function registerRoutes(app: Application) {
  app.use("/api/auth", authRoutes);
  app.use("/api/players", playersRouter);
}
