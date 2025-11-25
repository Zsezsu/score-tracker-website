import { Schema, model, HydratedDocument } from "mongoose";

export type AuthProvider = "mock" | "google" | "local";

export interface AuthAccount {
  provider: AuthProvider;
  providerId: string;
  email?: string;
  displayName?: string;
  createdAt: Date;
}

export type AuthAccountDocument = HydratedDocument<AuthAccount>;

const authAccountSchema = new Schema<AuthAccount>(
  {
    provider: {
      type: String,
      required: true,
      enum: ["mock", "google", "local"],
    },
    providerId: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
    },
    displayName: {
      type: String,
    },
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: false,
    },
  }
);

export const AuthAccountModel = model<AuthAccount>(
  "AuthAccount",
  authAccountSchema
);
