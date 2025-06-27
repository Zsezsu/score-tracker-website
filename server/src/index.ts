import express, { Request, Response } from "express";
import { connectDB } from "./db";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 4040;

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("Hello from TypeScript Express!");
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
