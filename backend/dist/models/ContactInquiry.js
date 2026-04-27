"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactInquiryModel = void 0;
const mongoose_1 = require("mongoose");
const contactInquirySchema = new mongoose_1.Schema({
    projectType: { type: String, required: true },
    services: { type: [String], default: [] },
    timeline: { type: String, default: "" },
    budget: { type: String, default: "" },
    name: { type: String, required: true },
    company: { type: String, default: "" },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, default: "" },
    brief: { type: String, required: true },
    fileUrl: { type: String },
    status: { type: String, enum: ["new", "in_review", "closed"], default: "new" },
}, { timestamps: true });
exports.ContactInquiryModel = (0, mongoose_1.model)("ContactInquiry", contactInquirySchema);
//# sourceMappingURL=ContactInquiry.js.map