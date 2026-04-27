"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobApplicationModel = void 0;
const mongoose_1 = require("mongoose");
const jobApplicationSchema = new mongoose_1.Schema({
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true },
    role: { type: String, required: true },
    portfolioUrl: { type: String },
    softwareSkills: { type: [String], default: [] },
    experience: { type: String, required: true },
    resumeUrl: { type: String },
    coverNote: { type: String, required: true },
    status: { type: String, enum: ["new", "shortlisted", "rejected"], default: "new" },
}, { timestamps: true });
exports.JobApplicationModel = (0, mongoose_1.model)("JobApplication", jobApplicationSchema);
//# sourceMappingURL=JobApplication.js.map