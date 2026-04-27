"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.contactRouter = void 0;
const express_1 = require("express");
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const contact_controller_1 = require("../controllers/contact.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const upload_middleware_1 = require("../middleware/upload.middleware");
const router = (0, express_1.Router)();
const inquiryLimiter = (0, express_rate_limit_1.default)({
    windowMs: 60 * 60 * 1000,
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: "Too many contact submissions. Try again in an hour." },
});
router.post("/", inquiryLimiter, upload_middleware_1.upload.single("file"), contact_controller_1.createContactInquiry);
router.get("/", auth_middleware_1.verifyToken, contact_controller_1.listContactInquiries);
router.get("/:id", auth_middleware_1.verifyToken, contact_controller_1.getContactInquiry);
exports.contactRouter = router;
//# sourceMappingURL=contact.routes.js.map