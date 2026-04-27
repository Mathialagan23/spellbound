"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createJobApplication = createJobApplication;
exports.listJobApplications = listJobApplications;
const JobApplication_1 = require("../models/JobApplication");
function parseArray(input) {
    if (!input)
        return [];
    try {
        const parsed = JSON.parse(input);
        return Array.isArray(parsed) ? parsed.map(String) : [];
    }
    catch {
        return [];
    }
}
async function createJobApplication(req, res) {
    const { fullName, email, phone, role, portfolioUrl, softwareSkills, experience, coverNote, } = req.body;
    if (!fullName || !email || !phone || !role || !experience || !coverNote) {
        res.status(400).json({ message: "Missing required fields" });
        return;
    }
    const created = await JobApplication_1.JobApplicationModel.create({
        fullName,
        email,
        phone,
        role,
        portfolioUrl: portfolioUrl || undefined,
        softwareSkills: parseArray(softwareSkills),
        experience,
        resumeUrl: req.file ? `/uploads/${req.file.filename}` : undefined,
        coverNote,
        status: "new",
    });
    res.status(201).json({ id: created._id, message: "Application submitted" });
}
async function listJobApplications(_req, res) {
    const applications = await JobApplication_1.JobApplicationModel.find().sort({ createdAt: -1 });
    res.status(200).json(applications);
}
//# sourceMappingURL=careers.controller.js.map