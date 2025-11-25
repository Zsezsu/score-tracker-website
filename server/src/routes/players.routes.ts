import { Router } from "express";
import { createPlayer } from "../controllers/players.controller";

const playersRouter = Router();

playersRouter.post("/", createPlayer);

// Later: playersRouter.get("/", listPlayers);

export default playersRouter;
