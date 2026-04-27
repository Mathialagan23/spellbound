import { Router } from "express";
import rateLimit from "express-rate-limit";
import {
  createJobApplication,
  listJobApplications,
} from "../controllers/careers.controller";
import { verifyToken } from "../middleware/auth.middleware";
import { upload } from "../middleware/upload.middleware";

const router = Router();
const applyLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 3,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many job applications. Try again in an hour." },
});

router.post("/apply", applyLimiter, upload.single("resume"), createJobApplication);
router.get("/applications", verifyToken, listJobApplications);

export const careersRouter = router;
