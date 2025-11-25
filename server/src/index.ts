import { connectDB } from "./db";
import dotenv from "dotenv";
import { createApp } from "./app/appBuilder";

dotenv.config();
const PORT = 4040;

async function start() {
  try {
    await connectDB();

    const app = createApp();

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

start();
