import { Schema, model, HydratedDocument, Types } from "mongoose";

export type PlayerKind = "registered" | "guest";

export interface Player {
  kind: PlayerKind;
  nickname: string;
  createdByAccountId: Types.ObjectId;
  accountId?: Types.ObjectId;
  createdAt: Date;
}

export type PlayerDocument = HydratedDocument<Player>;

const playerSchema = new Schema<Player>(
  {
    kind: {
      type: String,
      required: true,
      enum: ["registered", "guest"],
      default: "guest",
    },
    nickname: {
      type: String,
      required: true,
      trim: true,
    },
    createdByAccountId: {
      type: Schema.Types.ObjectId,
      ref: "AuthAccount",
      required: true,
      index: true,
    },
    accountId: {
      type: Schema.Types.ObjectId,
      ref: "AuthAccount",
      required: false,
    },
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: false,
    },
  }
);

/* ensure (createdByAccountId, nickname) is unique per owner.
So the same user can't create two players with identical nicknames. */
playerSchema.index(
  { createdByAccountId: 1, nickname: 1 },
  { unique: true }
);

export const PlayerModel = model<Player>("Player", playerSchema);
