"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.upload = void 0;
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const storage = multer_1.default.diskStorage({
    destination: (_req, _file, cb) => {
        cb(null, path_1.default.join(process.cwd(), "uploads"));
    },
    filename: (_req, file, cb) => {
        const safeName = `${Date.now()}-${file.originalname.replace(/\s+/g, "-")}`;
        cb(null, safeName);
    },
});
function fileFilter(_req, file, cb) {
    const allowed = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    if (allowed.includes(file.mimetype)) {
        cb(null, true);
        return;
    }
    cb(new Error("Only PDF/DOC/DOCX files are allowed"));
}
exports.upload = (0, multer_1.default)({
    storage,
    limits: { fileSize: 8 * 1024 * 1024 },
    fileFilter,
});
//# sourceMappingURL=upload.middleware.js.map