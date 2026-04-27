import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import type {} from "../types/express";
import { env } from "../config/env";

type AccessTokenPayload = {
  sub: string;
  role: "admin";
};

/**
 * Middleware to verify JWT token and attach userId to request
 * Expects Authorization header in format: "Bearer <token>"
 */
export function verifyToken(req: Request, res: Response, next: NextFunction) {
  const authorization = req.headers.authorization;
  if (!authorization?.startsWith("Bearer ")) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  const token = authorization.replace("Bearer ", "");

  try {
    const payload = jwt.verify(token, env.jwtAccessSecret) as AccessTokenPayload;
    
    // These properties are now properly typed in the extended Request interface
    req.userId = payload.sub;
    req.role = payload.role;
    
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
}
