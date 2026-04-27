"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cors_1 = __importDefault(require("cors"));
const express_1 = __importDefault(require("express"));
const fs_1 = __importDefault(require("fs"));
const helmet_1 = __importDefault(require("helmet"));
const path_1 = __importDefault(require("path"));
const db_1 = require("./config/db");
const env_1 = require("./config/env");
const error_middleware_1 = require("./middleware/error.middleware");
const auth_routes_1 = require("./routes/auth.routes");
const careers_routes_1 = require("./routes/careers.routes");
const contact_routes_1 = require("./routes/contact.routes");
const app = (0, express_1.default)();
const uploadsPath = path_1.default.join(process.cwd(), "uploads");
if (!fs_1.default.existsSync(uploadsPath)) {
    fs_1.default.mkdirSync(uploadsPath, { recursive: true });
}
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)({
    origin: env_1.env.frontendUrl,
    credentials: true,
}));
app.use(express_1.default.json({ limit: "1mb" }));
app.use(express_1.default.urlencoded({ extended: true }));
app.use("/uploads", express_1.default.static(uploadsPath));
app.use("/api/auth", auth_routes_1.authRouter);
app.use("/api/contact", contact_routes_1.contactRouter);
app.use("/api/careers", careers_routes_1.careersRouter);
app.get("/api/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
});
app.use(error_middleware_1.notFoundHandler);
app.use(error_middleware_1.errorHandler);
async function bootstrap() {
    await (0, db_1.connectDb)();
    app.listen(env_1.env.port, () => {
        // eslint-disable-next-line no-console
        console.log(`Spellbound backend running on port ${env_1.env.port}`);
    });
}
bootstrap().catch((error) => {
    // eslint-disable-next-line no-console
    console.error("Failed to start backend", error);
    process.exit(1);
});
//# sourceMappingURL=index.js.map