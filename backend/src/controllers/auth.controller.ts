import bcrypt from "bcryptjs";
import { Request, Response } from "express";
import type {} from "../types/express";
import { UserModel } from "../models/User";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "../utils/tokens";

export async function login(req: Request, res: Response) {
  const { email, password } = req.body as { email?: string; password?: string };

  if (!email || !password) {
    res.status(400).json({ message: "Email and password are required" });
    return;
  }

  const user = await UserModel.findOne({ email: email.toLowerCase() });
  if (!user) {
    res.status(401).json({ message: "Invalid credentials" });
    return;
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
  if (!isPasswordValid) {
    res.status(401).json({ message: "Invalid credentials" });
    return;
  }

  const accessToken = signAccessToken({ sub: String(user._id), role: user.role });
  const refreshToken = signRefreshToken({ sub: String(user._id), role: user.role });

  user.refreshToken = refreshToken;
  await user.save();

  res.status(200).json({
    accessToken,
    refreshToken,
    user: {
      id: user._id,
      email: user.email,
      role: user.role,
    },
  });
}

export async function refresh(req: Request, res: Response) {
  const { refreshToken } = req.body as { refreshToken?: string };

  if (!refreshToken) {
    res.status(400).json({ message: "Refresh token is required" });
    return;
  }

  try {
    const payload = verifyRefreshToken(refreshToken);
    const user = await UserModel.findById(payload.sub);

    if (!user || user.refreshToken !== refreshToken) {
      res.status(401).json({ message: "Invalid refresh token" });
      return;
    }

    const accessToken = signAccessToken({ sub: String(user._id), role: user.role });
    const nextRefreshToken = signRefreshToken({ sub: String(user._id), role: user.role });

    user.refreshToken = nextRefreshToken;
    await user.save();

    res.status(200).json({ accessToken, refreshToken: nextRefreshToken });
  } catch {
    res.status(401).json({ message: "Refresh token expired or invalid" });
  }
}

export async function logout(req: Request, res: Response) {
  // userId is now properly typed - no type errors!
  const userId = req.userId;
  if (!userId) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  const user = await UserModel.findById(userId);
  if (user) {
    user.refreshToken = undefined;
    await user.save();
  }

  res.status(200).json({ message: "Logged out successfully" });
}
