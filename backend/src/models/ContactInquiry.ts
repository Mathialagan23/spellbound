import { Schema, model } from "mongoose";

type ContactStatus = "new" | "in_review" | "closed";

export interface ContactInquiryDocument {
  projectType: string;
  services: string[];
  timeline: string;
  budget: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  brief: string;
  fileUrl?: string;
  status: ContactStatus;
  createdAt: Date;
  updatedAt: Date;
}

const contactInquirySchema = new Schema<ContactInquiryDocument>(
  {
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
  },
  { timestamps: true },
);

export const ContactInquiryModel = model<ContactInquiryDocument>("ContactInquiry", contactInquirySchema);
