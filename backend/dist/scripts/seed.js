"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const db_1 = require("../config/db");
const env_1 = require("../config/env");
const User_1 = require("../models/User");
async function seedAdmin() {
    await (0, db_1.connectDb)();
    const existing = await User_1.UserModel.findOne({ email: env_1.env.adminEmail.toLowerCase() });
    if (existing) {
        // eslint-disable-next-line no-console
        console.log("Admin user already exists");
        process.exit(0);
    }
    const passwordHash = await bcryptjs_1.default.hash(env_1.env.adminPassword, 12);
    await User_1.UserModel.create({
        email: env_1.env.adminEmail.toLowerCase(),
        passwordHash,
        role: "admin",
    });
    // eslint-disable-next-line no-console
    console.log("Admin user seeded successfully");
    process.exit(0);
}
seedAdmin().catch((error) => {
    // eslint-disable-next-line no-console
    console.error("Failed to seed admin", error);
    process.exit(1);
});
//# sourceMappingURL=seed.js.map