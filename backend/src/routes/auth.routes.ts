import { Router } from "express";
import rateLimit from "express-rate-limit";
import { login, logout, refresh } from "../controllers/auth.controller";
import { verifyToken } from "../middleware/auth.middleware";

const router = Router();
const authLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many login attempts. Try again in an hour." },
});

router.post("/login", authLimiter, login);
router.post("/refresh", refresh);
router.post("/logout", verifyToken, logout);

export const authRouter = router;
