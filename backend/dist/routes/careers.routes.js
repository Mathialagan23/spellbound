"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.careersRouter = void 0;
const express_1 = require("express");
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const careers_controller_1 = require("../controllers/careers.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const upload_middleware_1 = require("../middleware/upload.middleware");
const router = (0, express_1.Router)();
const applyLimiter = (0, express_rate_limit_1.default)({
    windowMs: 60 * 60 * 1000,
    max: 3,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: "Too many job applications. Try again in an hour." },
});
router.post("/apply", applyLimiter, upload_middleware_1.upload.single("resume"), careers_controller_1.createJobApplication);
router.get("/applications", auth_middleware_1.verifyToken, careers_controller_1.listJobApplications);
exports.careersRouter = router;
//# sourceMappingURL=careers.routes.js.map