import { Schema, model } from "mongoose";

type UserRole = "admin";

export interface UserDocument {
  email: string;
  passwordHash: string;
  role: UserRole;
  refreshToken?: string;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<UserDocument>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["admin"], default: "admin" },
    refreshToken: { type: String },
  },
  { timestamps: true },
);

export const UserModel = model<UserDocument>("User", userSchema);
