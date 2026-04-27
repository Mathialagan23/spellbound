import { Request, Response } from "express";
import { JobApplicationModel } from "../models/JobApplication";

function parseArray(input?: string) {
  if (!input) return [];

  try {
    const parsed = JSON.parse(input);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

export async function createJobApplication(req: Request, res: Response) {
  const {
    fullName,
    email,
    phone,
    role,
    portfolioUrl,
    softwareSkills,
    experience,
    coverNote,
  } = req.body as Record<string, string>;

  if (!fullName || !email || !phone || !role || !experience || !coverNote) {
    res.status(400).json({ message: "Missing required fields" });
    return;
  }

  const created = await JobApplicationModel.create({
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

export async function listJobApplications(_req: Request, res: Response) {
  const applications = await JobApplicationModel.find().sort({ createdAt: -1 });
  res.status(200).json(applications);
}
