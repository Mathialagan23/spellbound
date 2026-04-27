"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createContactInquiry = createContactInquiry;
exports.listContactInquiries = listContactInquiries;
exports.getContactInquiry = getContactInquiry;
const ContactInquiry_1 = require("../models/ContactInquiry");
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
async function createContactInquiry(req, res) {
    const { projectType, timeline, budget, name, company, email, phone, brief, services, } = req.body;
    if (!name || !email || !brief) {
        res.status(400).json({ message: "Name, email, and project brief are required" });
        return;
    }
    const created = await ContactInquiry_1.ContactInquiryModel.create({
        projectType: projectType ?? "",
        services: parseArray(services),
        timeline: timeline ?? "",
        budget: budget ?? "",
        name,
        company: company ?? "",
        email,
        phone: phone ?? "",
        brief,
        fileUrl: req.file ? `/uploads/${req.file.filename}` : undefined,
        status: "new",
    });
    res.status(201).json({ id: created._id, message: "Inquiry submitted" });
}
async function listContactInquiries(_req, res) {
    const inquiries = await ContactInquiry_1.ContactInquiryModel.find().sort({ createdAt: -1 });
    res.status(200).json(inquiries);
}
async function getContactInquiry(req, res) {
    const inquiry = await ContactInquiry_1.ContactInquiryModel.findById(req.params.id);
    if (!inquiry) {
        res.status(404).json({ message: "Inquiry not found" });
        return;
    }
    res.status(200).json(inquiry);
}
//# sourceMappingURL=contact.controller.js.map