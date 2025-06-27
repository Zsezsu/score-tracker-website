import mongoose from "mongoose";

const gameSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    players: { type: [String], required: true },
  },
  {
    timestamps: true,
  }
);

export const Game = mongoose.model("Game", gameSchema);
