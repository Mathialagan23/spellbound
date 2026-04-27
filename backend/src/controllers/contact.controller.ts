import { Request, Response } from "express";
import { ContactInquiryModel } from "../models/ContactInquiry";

function parseArray(input?: string) {
  if (!input) return [];

  try {
    const parsed = JSON.parse(input);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

export async function createContactInquiry(req: Request, res: Response) {
  const {
    projectType,
    timeline,
    budget,
    name,
    company,
    email,
    phone,
    brief,
    services,
  } = req.body as Record<string, string>;

  if (!name || !email || !brief) {
    res.status(400).json({ message: "Name, email, and project brief are required" });
    return;
  }

  const created = await ContactInquiryModel.create({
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

export async function listContactInquiries(_req: Request, res: Response) {
  const inquiries = await ContactInquiryModel.find().sort({ createdAt: -1 });
  res.status(200).json(inquiries);
}

export async function getContactInquiry(req: Request, res: Response) {
  const inquiry = await ContactInquiryModel.findById(req.params.id);

  if (!inquiry) {
    res.status(404).json({ message: "Inquiry not found" });
    return;
  }

  res.status(200).json(inquiry);
}
