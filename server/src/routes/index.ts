import { Application } from "express";
import authRoutes from "./auth.routes";

export function registerRoutes(app: Application) {
  app.use("/api/auth", authRoutes);
}
