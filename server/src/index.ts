import express, { NextFunction, Request, Response } from "express";
import { connectDB } from "./db";
import dotenv from "dotenv";
import { Game as GameModel } from "./models/Game";

dotenv.config();

const app = express();
const PORT = 4040;

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("Hello from TypeScript Express!");
});

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/api/games", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const games = await GameModel.find({});
    res.json(games);
  } catch (error) {
    next(error);
  }
});

app.post("/api/games", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, players } = req.body;

    if (!name || !Array.isArray(players) || players.length === 0) {
      res.status(400).json({ error: "Invalid input: name and players are required" });
    }

    const newGame = new GameModel({ name, players });
    const savedGame = await newGame.save();

    res.status(201).json(savedGame);
  } catch (error) {
    next(error);
  }
})

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
