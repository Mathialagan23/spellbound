import { Schema, model } from "mongoose";

type ApplicationStatus = "new" | "shortlisted" | "rejected";

export interface JobApplicationDocument {
  fullName: string;
  email: string;
  phone: string;
  role: string;
  portfolioUrl?: string;
  softwareSkills: string[];
  experience: string;
  resumeUrl?: string;
  coverNote: string;
  status: ApplicationStatus;
  createdAt: Date;
  updatedAt: Date;
}

const jobApplicationSchema = new Schema<JobApplicationDocument>(
  {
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
  },
  { timestamps: true },
);

export const JobApplicationModel = model<JobApplicationDocument>("JobApplication", jobApplicationSchema);
