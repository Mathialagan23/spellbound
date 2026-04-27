import { Router } from "express";
import rateLimit from "express-rate-limit";
import {
  createContactInquiry,
  getContactInquiry,
  listContactInquiries,
} from "../controllers/contact.controller";
import { verifyToken } from "../middleware/auth.middleware";
import { upload } from "../middleware/upload.middleware";

const router = Router();
const inquiryLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many contact submissions. Try again in an hour." },
});

router.post("/", inquiryLimiter, upload.single("file"), createContactInquiry);
router.get("/", verifyToken, listContactInquiries);
router.get("/:id", verifyToken, getContactInquiry);

export const contactRouter = router;
