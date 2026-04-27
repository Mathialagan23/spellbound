"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = login;
exports.refresh = refresh;
exports.logout = logout;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const User_1 = require("../models/User");
const tokens_1 = require("../utils/tokens");
async function login(req, res) {
    const { email, password } = req.body;
    if (!email || !password) {
        res.status(400).json({ message: "Email and password are required" });
        return;
    }
    const user = await User_1.UserModel.findOne({ email: email.toLowerCase() });
    if (!user) {
        res.status(401).json({ message: "Invalid credentials" });
        return;
    }
    const isPasswordValid = await bcryptjs_1.default.compare(password, user.passwordHash);
    if (!isPasswordValid) {
        res.status(401).json({ message: "Invalid credentials" });
        return;
    }
    const accessToken = (0, tokens_1.signAccessToken)({ sub: String(user._id), role: user.role });
    const refreshToken = (0, tokens_1.signRefreshToken)({ sub: String(user._id), role: user.role });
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
async function refresh(req, res) {
    const { refreshToken } = req.body;
    if (!refreshToken) {
        res.status(400).json({ message: "Refresh token is required" });
        return;
    }
    try {
        const payload = (0, tokens_1.verifyRefreshToken)(refreshToken);
        const user = await User_1.UserModel.findById(payload.sub);
        if (!user || user.refreshToken !== refreshToken) {
            res.status(401).json({ message: "Invalid refresh token" });
            return;
        }
        const accessToken = (0, tokens_1.signAccessToken)({ sub: String(user._id), role: user.role });
        const nextRefreshToken = (0, tokens_1.signRefreshToken)({ sub: String(user._id), role: user.role });
        user.refreshToken = nextRefreshToken;
        await user.save();
        res.status(200).json({ accessToken, refreshToken: nextRefreshToken });
    }
    catch {
        res.status(401).json({ message: "Refresh token expired or invalid" });
    }
}
async function logout(req, res) {
    const userId = req.userId;
    if (!userId) {
        res.status(401).json({ message: "Unauthorized" });
        return;
    }
    const user = await User_1.UserModel.findById(userId);
    if (user) {
        user.refreshToken = undefined;
        await user.save();
    }
    res.status(200).json({ message: "Logged out" });
}
//# sourceMappingURL=auth.controller.js.map