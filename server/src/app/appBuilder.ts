import { errorHandler } from "../middleware/errorHandler";
import { notFound } from "../middleware/notFound";
import express, { Application } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { mockAuth } from "../middleware/mockAuth";
import { registerRoutes } from "../routes";

export function createApp(): Application {
  const app = express();

  app.use(express.json());
  app.use(cookieParser());
  app.use(
    cors({
      origin: "http://localhost:5173",
      credentials: true,
    })
  );

  app.use(mockAuth);

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  registerRoutes(app);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
